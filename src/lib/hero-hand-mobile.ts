// Mão 3D do hero em telas sem as cenas de rolagem (celular, tablet, toque).
// Fica parada segurando o card: sem GSAP, sem pin e sem giro ao rolar. O three.js
// vem do mesmo chunk sob demanda da versão desktop. Se a GPU for fraca, o usuário
// pedir economia de dados ou a montagem falhar, a mão 2D continua no lugar.
export async function initMobileHand() {
  const rig = document.querySelector<HTMLElement>('#inicio [data-hero-rig]')
  if (!rig || rig.dataset.hand) return
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
  if (connection?.saveData) return
  const force = new URLSearchParams(location.search).has('hand3d')
  try {
    const { mountHand } = await import('./hero-hand-3d')
    const hand = await mountHand(rig, { force })
    hand?.setAngle(0, 0)
    document.documentElement.dataset.handStatus = hand ? '3d' : '2d'
  } catch {
    document.documentElement.dataset.handStatus = '2d'
  }
}
