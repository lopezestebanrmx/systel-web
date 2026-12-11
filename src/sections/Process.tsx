import { FileText, MessagesSquare, MonitorCheck, Rocket } from 'lucide-react'
import { PROCESS } from '@/content/studio'
import { Section } from '@/components/Section'
import { IconSteps } from '@/components/IconSteps'

const ICONS = [MessagesSquare, FileText, MonitorCheck, Rocket]

export function Process() {
  return (
    <Section
      id="proceso"
      tone="alt"
      label="03 · Cómo trabajamos"
      title="Así trabajamos un proyecto"
      intro="De la primera plática a la entrega, sabes en qué va tu proyecto."
    >
      <IconSteps steps={PROCESS.map((step, i) => ({ ...step, Icon: ICONS[i] }))} />
    </Section>
  )
}
