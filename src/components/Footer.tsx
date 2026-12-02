interface FooterProps {
  theme?: 'default' | 'purple';
}

export function Footer({ theme = 'default' }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isPurple = theme === 'purple';

  return (
    <footer
      className={`flex items-center justify-between gap-5 px-[5.5vw] py-[25px] text-[0.78rem] transition-colors duration-500 max-[420px]:flex-col max-[420px]:items-start ${
        isPurple
          ? 'border-t border-purple-300/15 bg-[#120722] text-purple-200/80'
          : 'bg-[#171714] text-white/75'
      }`}
    >
      <p className="m-0">
        © <span className="tabular-nums">{new Date().getFullYear()}</span> NOXUCORP.
      </p>
      <button
        type="button"
        onClick={scrollToTop}
        className="cursor-pointer text-white hover:underline whitespace-nowrap"
      >
        Volver arriba ↑
      </button>
    </footer>
  );
}
