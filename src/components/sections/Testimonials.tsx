import { Shield, Award, CheckCircle } from 'lucide-react';

// Depoimentos sem comprovação e o selo "+99% Histórico de Aprovações" foram removidos
// (publicidade OA: só afirmações verificáveis). Reintroduzir depoimentos apenas com
// origem pública comprovada (ex.: avaliações reais do Facebook/Google, com link e data).

const badges = [
  {
    title: 'Advogada inscrita na OA',
    subtitle: 'OA n.º 56666p',
    icon: Award,
    bg: 'bg-portugal-green/10',
    fg: 'text-portugal-green',
  },
  {
    title: 'Segurança LGPD',
    subtitle: 'Dados protegidos',
    icon: Shield,
    bg: 'bg-primary/10',
    fg: 'text-primary',
  },
  {
    title: 'Atualizado 2026',
    subtitle: 'Lei da Nacionalidade',
    icon: CheckCircle,
    bg: 'bg-gold/10',
    fg: 'text-gold',
  },
] as const;

export function Testimonials() {
  return (
    <section id="confianca" className="section-padding bg-background">
      <div className="container-width">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-gold font-medium text-sm uppercase tracking-wider mb-4 block">
            Confiança
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Atendimento conduzido por{' '}
            <span className="text-primary">advogada inscrita na Ordem</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Cada processo é acompanhado directamente pela Dra. Kathia Vianna, com
            informação actualizada à legislação em vigor.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {badges.map(({ title, subtitle, icon: Icon, bg, fg }) => (
            <div
              key={title}
              className="flex items-center gap-3 bg-muted/50 px-4 py-4 rounded-xl"
            >
              <div
                className={`w-12 h-12 ${bg} rounded-full flex items-center justify-center shrink-0`}
              >
                <Icon className={`w-6 h-6 ${fg}`} />
              </div>
              <div className="text-sm">
                <div className="font-semibold text-foreground">{title}</div>
                <div className="text-muted-foreground text-xs">{subtitle}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
