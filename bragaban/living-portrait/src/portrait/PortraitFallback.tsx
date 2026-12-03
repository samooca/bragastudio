import { MANIFEST } from './manifest'
export function PortraitFallback() {
  return <img src={MANIFEST.neutral} alt="Braga, o personagem da BragaBan, com óculos de armação preta e expressão cética" className="w-full h-full object-contain select-none" draggable={false} />
}
