import { Icon } from './Icons'

type BottomNavProps = {
  onOpenMembers: () => void
}

export function BottomNav({ onOpenMembers }: BottomNavProps) {
  return (
    <nav className="bottom-nav" aria-label="Azioni rapide">
      <a href="#calendario">
        <Icon name="calendar" />
        <span>Calendario</span>
      </a>
      <a className="bottom-nav-primary" href="#corsi">
        <Icon name="saber" />
        <span>Prova</span>
      </a>
      <button type="button" onClick={onOpenMembers}>
        <Icon name="people" />
        <span>Iscritti</span>
      </button>
    </nav>
  )
}
