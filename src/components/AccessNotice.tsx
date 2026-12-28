import { Mail, ShieldCheck, Zap } from "lucide-react";

export const DeliveryChannels = () => (
  <span className="inline-flex shrink-0 items-center justify-center gap-x-1.5 whitespace-nowrap">
    <span className="inline-flex items-center gap-1">
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-notice-success" role="img" aria-label="WhatsApp"><path d="M12 2a10 10 0 0 0-8.7 14.9L2 22l5.2-1.3A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.4-.2-2.7.7.7-2.6-.3-.4A8 8 0 1 1 12 20Zm4.4-5.8-1.5-.7c-.2-.1-.4-.1-.5.1l-.7.8c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3-2.6c-.2-.2-.1-.4.1-.5l.4-.5c.1-.2.2-.3.1-.5l-.7-1.7c-.1-.2-.2-.3-.4-.3h-.5c-.2 0-.4.1-.6.3-.3.3-.8.8-.8 1.9s.8 2.2.9 2.4c.1.1 1.6 2.4 3.9 3.4 1.5.6 2.2.6 2.8.5.5-.1 1.3-.6 1.5-1.1.2-.5.2-.9.1-1-.1-.1-.2-.2-.4-.3Z" /></svg>
      WhatsApp
    </span>
    <span className="font-normal">e</span>
    <span className="inline-flex items-center gap-1"><Mail className="h-4 w-4 shrink-0 text-primary" role="img" aria-label="E-mail" />e-mail</span>
  </span>
);

const AccessNotice = ({ variant = "delivery", dark = false }: { variant?: "delivery" | "guarantee"; dark?: boolean }) => (
  <div className={`mt-3 text-center font-[Helvetica,Arial,sans-serif] text-[11px] md:text-xs leading-[1.4] ${dark ? "text-cream/80" : "text-muted-foreground"}`}>
    {variant === "delivery" ? <>
      <p>Você recebe o acesso na hora, direto no seu</p>
      <p className={`flex items-center justify-center gap-1 font-bold ${dark ? "text-cream" : "text-foreground"}`}>
        <DeliveryChannels />
      </p>
    </> : <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
      <span className="inline-flex items-center gap-1"><Zap className="h-3.5 w-3.5 text-notice-success" aria-hidden="true" />Acesso imediato</span>
      <span className="inline-flex items-center gap-1"><ShieldCheck className="h-3.5 w-3.5 text-notice-success" aria-hidden="true" />Garantia de 7 dias</span>
    </p>}
  </div>
);

export default AccessNotice;