"""Verifica rotas editoriais num build servido localmente."""
import argparse
import json
from pathlib import Path

from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--base", default="http://localhost:3000")
parser.add_argument("--chromium", help="Executável Chromium do ambiente")
parser.add_argument("--capturas", required=True, type=Path)
parser.add_argument("--rota", action="append", help="Rota a testar. Por omissão, verifica E1–E6.")
parser.add_argument("--quiz-casamento", action="store_true", help="Verifica os dois percursos de cônjuges no quiz.")
args = parser.parse_args()
args.capturas.mkdir(parents=True, exist_ok=True)

paths = args.rota or [
    "/blog/cidadania-portuguesa-por-casamento-ou-uniao-de-facto",
    "/blog/como-contar-tres-anos-casamento-nacionalidade-portuguesa",
    "/blog/reconhecimento-judicial-uniao-de-facto-nacionalidade",
    "/blog/uniao-estavel-brasileira-nacionalidade-portuguesa",
    "/blog/como-transcrever-casamento-brasileiro-em-portugal",
    "/blog/documentos-nacionalidade-portuguesa-por-casamento",
    "/cidadania-portuguesa/transcricao-casamento",
]
with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=args.chromium)
    for device, options in [
        ('computador', {'viewport': {'width': 1440, 'height': 1000}}),
        ('iphone-13', playwright.devices['iPhone 13']),
    ]:
        context = browser.new_context(**options)
        sitemap = context.request.get(args.base.rstrip('/') + '/sitemap.xml')
        assert sitemap.ok
        page = context.new_page()
        for path in paths:
            slug = path.rsplit('/', 1)[1]
            assert page.goto(args.base.rstrip('/') + path, wait_until='domcontentloaded').ok
            assert page.locator('h1').count() == 1
            assert page.locator('meta[name=description]').get_attribute('content')
            canonical = 'https://viannalegal.com.br' + path
            assert page.locator('link[rel=canonical]').get_attribute('href') == canonical
            assert f'<loc>{canonical}</loc>' in sitemap.text()
            assert page.evaluate('document.documentElement.scrollWidth <= document.documentElement.clientWidth')
            assert '{{prazo:' not in page.locator('main').inner_text()
            schemas = [json.loads(value) for value in page.locator('script[type="application/ld+json"]').all_text_contents()]
            expected_type = 'BlogPosting' if path.startswith('/blog/') else 'Service'
            if path in {'/quanto-custa', '/prazos-e-acompanhamento'}:
                expected_type = 'FAQPage'
            assert any(value.get('@type') == expected_type for value in schemas), path
            faq = [item['name'] for value in schemas if value.get('@type') == 'FAQPage' for item in value['mainEntity']]
            assert all(question in page.locator('main').inner_text() for question in faq)
            internal = set(page.locator('main a[href^="/"]').evaluate_all('(links) => links.map(link => link.getAttribute("href"))'))
            for href in sorted(internal):
                assert context.request.get(args.base.rstrip('/') + href).ok, href
            page.screenshot(
                path=str(args.capturas / f'{device}-{slug}.png'),
                full_page=True,
                scale='css',
                animations='disabled',
            )
            print(device, path, f'FAQ={len(faq)} ligações={len(internal)}')
        if args.quiz_casamento:
            for label, heading, link in [
                ('Até 3 anos', 'Casamento ou união de facto — falta ultrapassar três anos',
                 '/blog/como-contar-tres-anos-casamento-nacionalidade-portuguesa'),
                ('Mais de 3 anos', 'Casamento ou união de facto com português(a)',
                 '/blog/documentos-nacionalidade-portuguesa-por-casamento'),
            ]:
                assert page.goto(args.base.rstrip('/') + '/quiz-elegibilidade').ok
                refuse = page.get_by_role('button', name='Recusar')
                if refuse.is_visible():
                    refuse.click()
                page.get_by_role('button', name='Não tenho ascendência', exact=False).click()
                page.get_by_role('button', name='Sou casado(a) ou em união de facto', exact=False).click()
                page.get_by_role('button', name=label, exact=False).click()
                page.get_by_role('heading', name=heading, exact=True).wait_for()
                assert page.locator(f'main a[href="{link}"]').is_visible(), link
                assert context.request.get(args.base.rstrip('/') + link).ok, link
                print(device, '/quiz-elegibilidade', label)
        context.close()
    browser.close()
