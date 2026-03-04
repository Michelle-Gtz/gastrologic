export default function Header() {
  return (
    <header className="bg-[#F8F8F8] pt-8 pb-4">
      <div className="max-w-3xl mx-auto flex items-center justify-center gap-2 px-4">
        <img
          src="/images/gastrologic-logo.png"
          alt="logo"
          className="w-16 h-16 object-contain"
        />
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-gray-800">
          GastroLogic
        </h1>
      </div>
    </header>
  );
}
