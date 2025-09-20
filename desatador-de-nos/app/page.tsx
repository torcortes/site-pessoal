
'use client'
import { motion } from 'framer-motion'
import { CheckCircle2, Stethoscope, HeartPulse, LifeBuoy, Shield, Phone, Mail, Clock, Scale, Building2, FileText, Brain, Hospital, Users, Sparkles } from 'lucide-react'
import { CONTACT } from './config'

const features = [
  { icon: <Brain className="w-6 h-6" />, title: 'Decisão clínica independente', desc: 'Pareceres e escolhas difíceis com base em evidências, sem conflito com prestadores ou pagadores.' },
  { icon: <LifeBuoy className="w-6 h-6" />, title: 'Alívio para famílias', desc: 'Tradução do caso, alinhamento de expectativas e coordenação com equipes hospitalares.' },
  { icon: <Shield className="w-6 h-6" />, title: 'Segurança e parcimônia', desc: 'Evito iatrogenias, uso criterioso de recursos e foco no que realmente muda desfechos.' },
  { icon: <Scale className="w-6 h-6" />, title: 'Ética e transparência', desc: 'Contrato claro, honorários definidos e relatório técnico quando necessário.' },
]

const steps = [
  { icon: <Phone className="w-5 h-5" />, title: 'Contato inicial (30–45 min)', desc: 'Entendo o problema, avalio urgência e defino se meu trabalho é adequado ao caso.' },
  { icon: <FileText className="w-5 h-5" />, title: 'Leitura do caso', desc: 'Análise de prontuário, exames e síntese dos principais nós clínicos.' },
  { icon: <Hospital className="w-5 h-5" />, title: 'Acompanhamento semanal', desc: 'Visitas e/ou reuniões com família e equipe. Duração típica de 5–10 dias.' },
  { icon: <Users className="w-5 h-5" />, title: 'Plano e relatório', desc: 'Entregáveis objetivos: sumário, riscos, próximos passos e gatilhos de alarme.' },
]

const packages = [
  { name: 'Diária de consultoria', price: 'R$ 1.200 / dia', bullets: ['Discussão do caso com a família','Contato com a equipe assistente (quando autorizado)','Síntese e recomendações prioritárias'] },
  { name: 'Semana intensiva (5 dias)', price: 'R$ 5.400', bullets: ['Acompanhamento diário','Reunião estruturada com todos os envolvidos','Relatório executivo (1–2 páginas)'], badge: 'Mais procurado' },
  { name: 'Parecer técnico jurídico', price: 'Sob orçamento', bullets: ['Análise documental','Parecer independente e defensável','Disponível para calls com advogados'] },
]

const CasePills = () => (
  <div className="flex flex-wrap gap-2">
    {[
      'Quadro grave sem diagnóstico claro',
      'Decisão de UTI / limitação de suporte',
      'Polifarmácia e eventos adversos',
      'Dúvida entre operar ou não',
      'Exames em excesso, pouca clareza',
      'Transição hospital → casa / cuidados paliativos',
    ].map((t) => (
      <span key={t} className="px-3 py-1 rounded-full border text-sm">{t}</span>
    ))}
  </div>
)

export default function Page() {
  const { phoneDisplay, whatsappLink, email, baseCity, crm } = CONTACT

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-sky-50 via-white to-white" />
        <div className="max-w-6xl mx-auto px-4 pt-12 pb-10">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Sparkles className="w-4 h-4" />
            <span>Consultoria clínica independente</span>
          </div>

          <div className="grid md:grid-cols-2 gap-10 items-center mt-6">
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <h1 className="text-4xl md:text-5xl font-semibold leading-tight">
                Médico <span className="text-sky-700">“desatador de nós”</span> em casos graves, complicados e complexos
              </h1>
              <p className="mt-4 text-lg text-gray-700">
                Decisão clínica independente, baseada em evidências e valores da família. Menos ruído, mais clareza.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={whatsappLink} className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 bg-sky-700 text-white hover:bg-sky-800 transition shadow">
                  <Phone className="w-5 h-5" /> Falar no WhatsApp
                </a>
                <a href={`mailto:${email}`} className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 border hover:bg-gray-50 transition">
                  <Mail className="w-5 h-5" /> Enviar e‑mail
                </a>
              </div>
              <div className="mt-6 text-sm text-gray-600 flex items-center gap-3">
                <Clock className="w-4 h-4" /> Atendo com janela rápida de disponibilidade para casos urgentes
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
              <div className="relative bg-white rounded-2xl shadow-xl p-6 border">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-sky-50">
                    <Stethoscope className="w-7 h-7 text-sky-700" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">O que eu faço</h3>
                    <p className="text-gray-600">Segunda opinião, coordenação de cuidados e decisão compartilhada.</p>
                  </div>
                </div>
                <div className="mt-5 space-y-3">
                  <CasePills />
                </div>
                <div className="mt-6 text-sm text-gray-600">
                  * Não realizo procedimentos. Atuação sempre ética e integrada à equipe assistente.
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </header>

      <section className="py-12 border-t">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-semibold">Por que este serviço existe</h2>
          <p className="mt-3 text-gray-700 max-w-3xl">
            Em cenários de alta complexidade, há excesso de informação e falta de síntese. Minha função é reduzir incerteza:
            identificar o que muda desfecho, poupar intervenções inúteis e alinhar condutas aos valores da família.
          </p>
          <div className="grid md:grid-cols-4 gap-6 mt-8">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl border p-5 shadow-sm">
                <div className="mb-3 text-sky-700">{f.icon}</div>
                <h3 className="font-medium">{f.title}</h3>
                <p className="text-gray-600 text-sm mt-1">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-semibold">Como funciona</h2>
          <div className="grid md:grid-cols-4 gap-6 mt-6">
            {steps.map((s) => (
              <div key={s.title} className="rounded-2xl bg-white border p-5 shadow-sm">
                <div className="mb-2 text-sky-700">{s.icon}</div>
                <h3 className="font-medium">{s.title}</h3>
                <p className="text-gray-600 text-sm mt-1">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-semibold">Honorários e pacotes</h2>
          <p className="mt-2 text-gray-600">Contrato direto. Acerto a cada 7 dias. Valores podem mudar conforme complexidade e deslocamento.</p>
          <div className="grid md:grid-cols-3 gap-6 mt-6">
            {packages.map((p) => (
              <div key={p.name} className={`relative rounded-2xl border p-6 shadow-sm ${p.badge ? 'ring-2 ring-sky-700' : ''}`}>
                {p.badge && (<span className="absolute -top-3 right-4 bg-sky-700 text-white text-xs px-2 py-1 rounded-full">{p.badge}</span>)}
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <div className="text-2xl font-bold mt-2">{p.price}</div>
                <ul className="mt-4 space-y-2 text-sm">
                  {p.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 mt-0.5 text-sky-700" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white border p-6 shadow-sm">
            <h3 className="text-xl font-semibold">Para quem é</h3>
            <ul className="mt-3 space-y-2 text-gray-700">
              <li>Famílias que desejam <strong>clareza e síntese</strong> diante de casos complexos</li>
              <li>Empresas/seguradoras que precisam <strong>avaliar risco e custo clínico</strong></li>
              <li>Escritórios de advocacia buscando <strong>parecer técnico independente</strong></li>
            </ul>
          </div>
          <div className="rounded-2xl bg-white border p-6 shadow-sm">
            <h3 className="text-xl font-semibold">Não é para</h3>
            <ul className="mt-3 space-y-2 text-gray-700">
              <li>Quem busca <strong>procedimentos</strong> ou atendimento ambulatorial de rotina</li>
              <li>Casos sem autorização familiar para troca de informações</li>
              <li>Demandas que impliquem conflito ético ou litigância temerária</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-6 items-start">
          <div className="md:col-span-2">
            <h2 className="text-2xl md:text-3xl font-semibold">Compromissos</h2>
            <ul className="mt-4 space-y-3 text-gray-700">
              <li className="flex gap-3"><Shield className="w-5 h-5 mt-1 text-sky-700" /> Sigilo e LGPD: acesso mínimo aos dados e guarda segura das informações.</li>
              <li className="flex gap-3"><HeartPulse className="w-5 h-5 mt-1 text-sky-700" /> Medicina baseada em evidências e valores: decisões alinhadas aos objetivos da família.</li>
              <li className="flex gap-3"><Building2 className="w-5 h-5 mt-1 text-sky-700" /> Independência financeira: sem vínculos com hospitais, indústria ou planos.</li>
            </ul>
          </div>
          <div className="rounded-2xl border p-6 shadow-sm">
            <h3 className="font-semibold">Informações</h3>
            <div className="mt-3 text-sm text-gray-700 space-y-1">
              <div><strong>Base:</strong> {baseCity} (online e presencial sob consulta)</div>
              <div><strong>CRM:</strong> {crm}</div>
              <div><strong>Horários:</strong> agendamento com prioridade para casos urgentes</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-semibold">O que clientes dizem</h2>
          <div className="grid md:grid-cols-3 gap-6 mt-6">
            {[1,2,3].map((i) => (
              <div key={i} className="rounded-2xl bg-white border p-6 shadow-sm text-gray-700">
                <p>“Conseguimos entender o que realmente importava e tomar decisões difíceis com serenidade.”</p>
                <div className="mt-3 text-sm text-gray-500">Família • Caso UTI</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-sky-700 text-white">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-6 items-center">
          <div className="md:col-span-2">
            <h2 className="text-2xl md:text-3xl font-semibold">Converse comigo sobre o seu caso</h2>
            <p className="mt-2 text-sky-100">Envie um resumo objetivo (idade, diagnóstico, problemas, principal decisão difícil) e combinamos os próximos passos.</p>
          </div>
          <div className="flex gap-3 md:justify-end">
            <a href={whatsappLink} className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 bg-white text-sky-800 hover:bg-sky-50 transition">
              <Phone className="w-5 h-5" /> WhatsApp
            </a>
            <a href={`mailto:${email}`} className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 border border-white/40 hover:bg-white hover:text-sky-800 transition">
              <Mail className="w-5 h-5" /> E‑mail
            </a>
          </div>
        </div>
      </section>

      <footer className="py-8 text-sm text-gray-500">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>© {new Date().getFullYear()} Médico Consultor em Casos Complexos. Todos os direitos reservados.</div>
          <div className="flex items-center gap-4">
            <a className="hover:underline" href="#">Política de Privacidade</a>
            <a className="hover:underline" href="#">Termos de Serviço</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
