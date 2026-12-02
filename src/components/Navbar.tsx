export type ActiveSection = 'inicio' | 'proyectos' | 'contactos';

interface NavbarProps {
  activeSection: ActiveSection;
  onNavigate: (section: ActiveSection) => void;
  theme?: 'default' | 'purple';
}

export function Navbar({
  activeSection,
  onNavigate,
  theme = 'default',
}: NavbarProps) {
  const navItems: { id: ActiveSection; label: string }[] = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'proyectos', label: 'Proyectos' },
    { id: 'contactos', label: 'Contactos' },
  ];

  const isPurple = theme === 'purple';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 border-b px-[5.5vw] py-[22px] backdrop-blur-[14px] transition-colors duration-500 ${
        isPurple
          ? 'border-purple-300/15 bg-[#2b1250]/85'
          : 'border-[#171714]/[0.1] bg-[#e09a14]/80'
      }`}
    >
      <nav
        className="mx-auto flex w-full max-w-[1160px] items-center justify-between gap-[30px]"
        aria-label="Navegación principal"
      >
        <button
          type="button"
          onClick={() => onNavigate('inicio')}
          aria-label="NOXUCORP, inicio"
          className={`inline-flex cursor-pointer items-baseline gap-[5px] font-display text-[1.65rem] font-black tracking-[-0.09em] transition-colors duration-500 whitespace-nowrap shrink-0 focus-visible:outline-3 focus-visible:outline-offset-4 max-[760px]:text-[1.38rem] max-[420px]:gap-[3px] max-[420px]:text-[1.22rem] ${
            isPurple
              ? 'text-white focus-visible:outline-purple-300'
              : 'text-[#171714] focus-visible:outline-[#625000]'
          }`}
        >
          NOXU
          <small className="text-[0.59rem] font-extrabold tracking-[0.12em] max-[420px]:text-[0.48rem]">
            CORP
          </small>
        </button>

        <div className="flex items-center gap-[clamp(18px,4vw,46px)] max-[420px]:gap-[11px]">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative cursor-pointer text-[0.88rem] font-semibold transition-colors duration-500 whitespace-nowrap shrink-0 focus-visible:outline-3 focus-visible:outline-offset-4 max-[760px]:text-[0.78rem] max-[420px]:text-[0.71rem] ${
                  isPurple
                    ? 'text-purple-100 hover:text-white focus-visible:outline-purple-300'
                    : 'text-[#171714] focus-visible:outline-[#625000]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute right-0 -bottom-[7px] left-0 h-[2px] transition-transform duration-250 ease-out ${
                    isPurple ? 'bg-[#c084fc]' : 'bg-[#171714]'
                  } ${
                    isActive
                      ? 'scale-x-100 origin-left'
                      : 'scale-x-0 origin-right group-hover:scale-x-100 group-hover:origin-left'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
