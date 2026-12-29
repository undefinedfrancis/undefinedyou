"use client";

import { useState } from "react";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { useLocale } from "@/components/LocaleProvider";

const contacts = [
  { id: "github", labelKey: "contact.github", icon: faGithub, value: "github.com/jingle3083176110-ai", href: "https://github.com/jingle3083176110-ai" },
  {
    id: "email",
    labelKey: "contact.email",
    icon: faEnvelope,
    emails: [
      { label: "Gmail", value: "jingle3083176110@gmail.com" },
      { label: "QQ Mail", value: "3083176110@qq.com" },
      { label: "Outlook", value: "undefinedfrancis@outlook.com" },
    ],
  },
  { id: "xiaohongshu", labelKey: "contact.xiaohongshu", icon: null, value: "undefined · 小红书号 18109314385", href: "", media: "/contact/xiaohongshu.jpg" },
  { id: "wechat", labelKey: "contact.wechat", icon: null, value: "非人池令", href: "", media: "/contact/wechat-qr.jpg" },
];

function ContactIcon({ item }) {
  if (item.id === "xiaohongshu") {
    // Simple Icons: Xiaohongshu. Keep the SVG local like the WeChat icon.
    return (
      <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true" fill="currentColor">
        <path d="M22.405 9.879c.002.016.01.02.07.019h.725a.797.797 0 0 0 .78-.972.794.794 0 0 0-.884-.618.795.795 0 0 0-.692.794c0 .101-.002.666.001.777zm-11.509 4.808c-.203.001-1.353.004-1.685.003a2.528 2.528 0 0 1-.766-.126.025.025 0 0 0-.03.014L7.7 16.127a.025.025 0 0 0 .01.032c.111.06.336.124.495.124.66.01 1.32.002 1.981 0 .01 0 .02-.006.023-.015l.712-1.545a.025.025 0 0 0-.024-.036zM.477 9.91c-.071 0-.076.002-.076.01a.834.834 0 0 0-.01.08c-.027.397-.038.495-.234 3.06-.012.24-.034.389-.135.607-.026.057-.033.042.003.112.046.092.681 1.523.787 1.74.008.015.011.02.017.02.008 0 .033-.026.047-.044.147-.187.268-.391.371-.606.306-.635.44-1.325.486-1.706.014-.11.021-.22.03-.33l.204-2.616.022-.293c.003-.029 0-.033-.03-.034zm7.203 3.757a1.427 1.427 0 0 1-.135-.607c-.004-.084-.031-.39-.235-3.06a.443.443 0 0 0-.01-.082c-.004-.011-.052-.008-.076-.008h-1.48c-.03.001-.034.005-.03.034l.021.293c.076.982.153 1.964.233 2.946.05.4.186 1.085.487 1.706.103.215.223.419.37.606.015.018.037.051.048.049.02-.003.742-1.642.804-1.765.036-.07.03-.055.003-.112zm3.861-.913h-.872a.126.126 0 0 1-.116-.178l1.178-2.625a.025.025 0 0 0-.023-.035l-1.318-.003a.148.148 0 0 1-.135-.21l.876-1.954a.025.025 0 0 0-.023-.035h-1.56c-.01 0-.02.006-.024.015l-.926 2.068c-.085.169-.314.634-.399.938a.534.534 0 0 0-.02.191.46.46 0 0 0 .23.378.981.981 0 0 0 .46.119h.59c.041 0-.688 1.482-.834 1.972a.53.53 0 0 0-.023.172.465.465 0 0 0 .23.398c.15.092.342.12.475.12l1.66-.001c.01 0 .02-.006.023-.015l.575-1.28a.025.025 0 0 0-.024-.035zm-6.93-4.937H3.1a.032.032 0 0 0-.034.033c0 1.048-.01 2.795-.01 6.829 0 .288-.269.262-.28.262h-.74c-.04.001-.044.004-.04.047.001.037.465 1.064.555 1.263.01.02.03.033.051.033.157.003.767.009.938-.014.153-.02.3-.06.438-.132.3-.156.49-.419.595-.765.052-.172.075-.353.075-.533.002-2.33 0-4.66-.007-6.991a.032.032 0 0 0-.032-.032zm11.784 6.896c0-.014-.01-.021-.024-.022h-1.465c-.048-.001-.049-.002-.05-.049v-4.66c0-.072-.005-.07.07-.07h.863c.08 0 .075.004.075-.074V8.393c0-.082.006-.076-.08-.076h-3.5c-.064 0-.075-.006-.075.073v1.445c0 .083-.006.077.08.077h.854c.075 0 .07-.004.07.07v4.624c0 .095.008.084-.085.084-.37 0-1.11-.002-1.304 0-.048.001-.06.03-.06.03l-.697 1.519s-.014.025-.008.036c.006.01.013.008.058.008 1.748.003 3.495.002 5.243.002.03-.001.034-.006.035-.033v-1.539zm4.177-3.43c0 .013-.007.023-.02.024-.346.006-.692.004-1.037.004-.014-.002-.022-.01-.022-.024-.005-.434-.007-.869-.01-1.303 0-.072-.006-.071.07-.07l.733-.003c.041 0 .081.002.12.015.093.025.16.107.165.204.006.431.002 1.153.001 1.153zm2.67.244a1.953 1.953 0 0 0-.883-.222h-.18c-.04-.001-.04-.003-.042-.04V10.21c0-.132-.007-.263-.025-.394a1.823 1.823 0 0 0-.153-.53 1.533 1.533 0 0 0-.677-.71 2.167 2.167 0 0 0-1-.258c-.153-.003-.567 0-.72 0-.07 0-.068.004-.068-.065V7.76c0-.031-.01-.041-.046-.039H17.93s-.016 0-.023.007c-.006.006-.008.012-.008.023v.546c-.008.036-.057.015-.082.022h-.95c-.022.002-.028.008-.03.032v1.481c0 .09-.004.082.082.082h.913c.082 0 .072.128.072.128V11.19s.003.117-.06.117h-1.482c-.068 0-.06.082-.06.082v1.445s-.01.068.064.068h1.457c.082 0 .076-.006.076.079v3.225c0 .088-.007.081.082.081h1.43c.09 0 .082.007.082-.08v-3.27c0-.029.006-.035.033-.035l2.323-.003c.098 0 .191.02.28.061a.46.46 0 0 1 .274.407c.008.395.003.79.003 1.185 0 .259-.107.367-.33.367h-1.218c-.023.002-.029.008-.028.033.184.437.374.871.57 1.303a.045.045 0 0 0 .04.026c.17.005.34.002.51.003.15-.002.517.004.666-.01a2.03 2.03 0 0 0 .408-.075c.59-.18.975-.698.976-1.313v-1.981c0-.128-.01-.254-.034-.38 0 .078-.029-.641-.724-.998z" />
      </svg>
    );
  }
  if (item.id === "wechat") {
    return (
      <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true" fill="currentColor">
        <path d="M23.541 12.748c-.609-1.38-1.758-2.476-3.092-3.151-2.354-1.192-5.281-1.185-7.629.03-1.631.837-2.993 2.337-3.379 4.162-.318 1.344-.033 2.791.68 3.961 1.061 1.762 2.979 2.887 4.971 3.248 1.443.293 2.936.119 4.338-.285.842.326 1.592.854 2.408 1.246-.211-.707-.436-1.406-.676-2.102.916-.65 1.746-1.461 2.244-2.479.744-1.415.789-3.171.135-4.63zm-9.924-9.466c-2.495-1.404-5.602-1.615-8.286-.645-1.764.635-3.36 1.815-4.346 3.42-.895 1.45-1.23 3.258-.799 4.917.433 1.84 1.711 3.383 3.262 4.413-.3.85-.585 1.699-.855 2.555.975-.51 1.95-1.043 2.926-1.561 1.17.375 2.415.559 3.66.518-.33-.943-.405-1.965-.255-2.951.225-1.371.975-2.625 1.994-3.554 1.726-1.615 4.171-2.296 6.496-2.131-.436-2.135-1.936-3.939-3.824-4.98h.027z" />
      </svg>
    );
  }
  return <FontAwesomeIcon icon={item.icon} className="text-lg" aria-hidden="true" />;
}

export default function ContactOrbit() {
	const { t } = useLocale();
  const [activeId, setActiveId] = useState("github");
  const active = contacts.find((item) => item.id === activeId);

  return (
    <div className="mt-12 max-w-3xl">
      <div className="flex flex-wrap gap-3">
        {contacts.map((item, index) => {
          const selected = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveId(item.id)}
              aria-pressed={selected}
              aria-label={`${t("contact.show")} ${t(item.labelKey)}`}
              className={`group relative flex h-14 w-14 items-center justify-center rounded-full border transition-all duration-300 ${selected ? "border-[#e6c78f] bg-[#292722] text-[#f5f0e8] shadow-[0_0_0_4px_rgba(230,199,143,.08)]" : "border-offwhite/30 text-offwhite hover:-translate-y-1 hover:border-offwhite hover:bg-offwhite/10"}`}
            >
              <ContactIcon item={item} />
              <span className="sr-only">{t(item.labelKey)}</span>
              <span className="pointer-events-none absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.13em] text-softgray opacity-0 transition-opacity group-hover:opacity-100">
                0{index + 1}
              </span>
            </button>
          );
        })}
      </div>
      <div className="mt-10 flex min-h-16 items-start justify-between gap-6 border-y border-offwhite/20 py-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-softgray">{t(active.labelKey)}</p>
          {active.emails ? (
            <div className="mt-3 space-y-2">
              {active.emails.map((email) => (
                <p key={email.value} className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-sans text-sm text-offwhite">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-softgray">{email.label}</span>
                  <a href={`mailto:${email.value}`} className="underline decoration-offwhite/40 underline-offset-4 transition-colors hover:text-[#e6c78f]">{email.value}</a>
                </p>
              ))}
            </div>
          ) : <p className="mt-2 font-sans text-sm text-offwhite">{active.valueKey ? t(active.valueKey) : active.value}</p>}
          {active.media && <Image src={active.media} alt={active.id === "wechat" ? `${t(active.labelKey)} QR code` : "Xiaohongshu profile"} width={258} height={258} className="mt-5 max-h-72 w-auto rounded-lg" />}
        </div>
        {active.href ? <a href={active.href} target="_blank" rel="noreferrer" className="font-mono text-[10px] uppercase tracking-[0.18em] text-offwhite underline underline-offset-4">{t("contact.open")} ↗</a> : active.emails ? <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-softgray">{t("contact.chooseAddress")}</span> : active.media ? null : <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-softgray">{t("contact.awaiting")}</span>}
      </div>
    </div>
  );
}
