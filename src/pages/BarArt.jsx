/* Tezgâhtaki boyalı eşyalar ve boş sayfa çizimleri. İçeceklerle aynı sohbette, aynı tarzda çizildi; tools/scene.py ile hazırlanır. */
const SIZE = { register: [361, 389], machine: [400, 378], cookie: [300, 297], cake: [258, 300], cupcake: [210, 300], croissant: [300, 186], board: [340, 271], notebook: [340, 242] };
export const Art = ({ n, className = "", lazy }) => <img className={"art " + className} src={`img/scene/${n}.webp`} alt="" width={SIZE[n][0]} height={SIZE[n][1]} draggable="false" loading={lazy ? "lazy" : undefined} />;
