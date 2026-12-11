import {
  LockKeyhole, HardDrive, EyeOff, Sparkles, KeyRound, ShieldCheck, Shield, Fingerprint, Database,
  CloudOff, Smartphone, Zap, Layers, FileLock, Lock, Eye, Server, Cpu, Wifi, WifiOff, Download,
  Star, Heart, Bell, Settings, Globe, Code, Terminal, Archive, FolderLock, ScanFace, Vault, CircleHelp,
  type LucideIcon,
} from "lucide-react";

export const iconRegistry: Record<string, LucideIcon> = {
  "lock-keyhole": LockKeyhole, "hard-drive": HardDrive, "eye-off": EyeOff, sparkles: Sparkles,
  "key-round": KeyRound, "shield-check": ShieldCheck, shield: Shield, fingerprint: Fingerprint,
  database: Database, "cloud-off": CloudOff, smartphone: Smartphone, zap: Zap, layers: Layers,
  "file-lock": FileLock, lock: Lock, eye: Eye, server: Server, cpu: Cpu, wifi: Wifi,
  "wifi-off": WifiOff, download: Download, star: Star, heart: Heart, bell: Bell, settings: Settings,
  globe: Globe, code: Code, terminal: Terminal, archive: Archive, "folder-lock": FolderLock,
  "scan-face": ScanFace, vault: Vault,
};

export const iconNames = Object.keys(iconRegistry);

export function Icon({ name, className }: { name: string; className?: string }) {
  const Cmp = iconRegistry[name] ?? CircleHelp;
  return <Cmp className={className} aria-hidden="true" />;
}
