import logo from "../../../assets/logo.png";

export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <img src={logo} width="80" height="80" />

      <span className="text-xl font-semibold text-foreground">
        Orby
      </span>
    </div>
  );
}