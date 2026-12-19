/* What do I know?: FİZİK
   İki ders: Temel Fizik (FZ) ve İleri Fizik (İF).
   Fizikte dillerdeki gibi (A1–C2, N5–N1) resmi bir seviye sistemi yok, o yüzden kendi seviyelerimizi kullanıyoruz:
     F1 = lise temel (≈ TYT / AP Physics 1)
     F2 = lise ileri (≈ AYT / AP Physics 2)
     F3 = üniversite giriş fiziği, calculus'lu (≈ AP Physics C)
     F4 = üniversite 2. sınıf
     F5 = üniversite 3. sınıf
   Temel Fizik F1 → F3'ü, İleri Fizik F4 → F5'i kapsar.
   lvNames = soru seviyesinin adı (lv 1, 2, 3). placeNames = seviye testi sonucunda "seviyen" yazısı
   (0 = hiçbir seviye geçilmedi, 1 = ilk seviye geçildi, …).
   Fizik iki dilli: why = Türkçe açıklama, we = İngilizce açıklama. Soruların Türkçesi qt.js'te. */

export const PHYSICS_PLACEMENT = [
{id:"seviye-fizik",code:"FZ",subject:"Temel Fizik",
 lvNames:{1:"F1",2:"F2",3:"F3"},
 placeNames:["F1","F2","F3","F3 tamam"],
 start:{
  0:"F1 (lise temel). Birimler, hız ve vektörlerle başla: Ders 1.",
  1:"F2 (lise ileri). Hareket ve Newton yasaları tamam. Enerji, momentum, dalgalar ve elektrikle devam et.",
  2:"F3 (üniversite giriş). Calculus'lu fiziğe geç: türev ve integralle hareket, iş, dönme, Gauss yasası.",
  3:"Temel Fizik tamam. İleri Fizik'in seviye testini çöz."},
 source:"Lise ve üniversite giriş fiziği konularına göre yazılmış özgün sorular (g ≈ 10 m/s²)",qs:[
{lv:1,q:"A car travels 120 km in 2 hours. What is its average speed?",ok:"60 km/h",no:["240 km/h","30 km/h","120 km/h"],why:"Ortalama hız = yol ÷ zaman = 120 ÷ 2 = 60 km/h.",we:"Average speed = distance ÷ time = 120 ÷ 2 = 60 km/h."},
{lv:1,q:"What is the SI unit of force?",ok:"newton (N)",no:["joule (J)","watt (W)","pascal (Pa)"],why:"Kuvvet newton. Joule enerji, watt güç, pascal basınç birimi.",we:"Force is measured in newtons. The joule is energy, the watt is power, the pascal is pressure."},
{lv:1,q:"The net force on a moving object is zero. What happens to it?",ok:"It keeps moving at a constant velocity",no:["It slows down and stops","It speeds up","It must be at rest"],why:"Newton'un 1. yasası: net kuvvet yoksa hız değişmez.",we:"Newton's first law: with no net force, the velocity does not change."},
{lv:1,q:"An object is dropped from rest (no air resistance, g = 10 m/s²). What is its speed after 2 s?",ok:"20 m/s",no:["10 m/s","5 m/s","40 m/s"],why:"v = g·t = 10 × 2 = 20 m/s.",we:"v = g·t = 10 × 2 = 20 m/s."},
{lv:1,q:"What net force gives a 5 kg box an acceleration of 2 m/s²?",ok:"10 N",no:["2.5 N","7 N","3 N"],why:"F = m·a = 5 × 2 = 10 N.",we:"F = m·a = 5 × 2 = 10 N."},
{lv:2,q:"What is the kinetic energy of a 2 kg ball moving at 3 m/s?",ok:"9 J",no:["6 J","18 J","3 J"],why:"KE = ½·m·v² = ½ × 2 × 9 = 9 J.",we:"KE = ½·m·v² = ½ × 2 × 9 = 9 J."},
{lv:2,q:"A 2 kg cart moving at 4 m/s hits a 2 kg cart at rest. They stick together. What is their speed after the collision?",ok:"2 m/s",no:["4 m/s","1 m/s","8 m/s"],why:"Momentum korunur: 2 × 4 = (2 + 2)·v → v = 2 m/s.",we:"Momentum is conserved: 2 × 4 = (2 + 2)·v, so v = 2 m/s."},
{lv:2,q:"Two 6 Ω resistors are connected in parallel. What is the total resistance?",ok:"3 Ω",no:["12 Ω","6 Ω","36 Ω"],why:"Paralelde: 1/R = 1/6 + 1/6 = 1/3 → R = 3 Ω.",we:"In parallel: 1/R = 1/6 + 1/6 = 1/3, so R = 3 Ω."},
{lv:2,q:"A wave has a frequency of 5 Hz and a wavelength of 2 m. What is its speed?",ok:"10 m/s",no:["2.5 m/s","7 m/s","0.4 m/s"],why:"v = f·λ = 5 × 2 = 10 m/s.",we:"v = f·λ = 5 × 2 = 10 m/s."},
{lv:2,q:"The distance between two charges is doubled. What happens to the electric force between them?",ok:"It becomes one quarter",no:["It becomes half","It doubles","It stays the same"],why:"Coulomb yasası: F ∝ 1/r². Uzaklık 2 katı → kuvvet 1/4.",we:"Coulomb's law: F ∝ 1/r². Twice the distance gives one quarter of the force."},
{lv:3,q:"The position of an object is x(t) = 3t² + 2t (meters). What is its velocity at t = 2 s?",ok:"14 m/s",no:["16 m/s","12 m/s","8 m/s"],why:"v = dx/dt = 6t + 2. t = 2'de v = 14 m/s.",we:"v = dx/dt = 6t + 2. At t = 2, v = 14 m/s."},
{lv:3,q:"A ball is thrown straight up at 20 m/s (g = 10 m/s²). What is its maximum height?",ok:"20 m",no:["40 m","10 m","2 m"],why:"h = v² ÷ (2g) = 400 ÷ 20 = 20 m.",we:"h = v² ÷ (2g) = 400 ÷ 20 = 20 m."},
{lv:3,q:"A solid disk and a thin ring have the same mass and radius. Both roll down the same slope without slipping. Which reaches the bottom first?",ok:"The solid disk",no:["The ring","They arrive at the same time","It depends on the mass"],why:"Diskin eylemsizlik momenti (½MR²) halkanınkinden (MR²) küçük. Enerjinin daha azı dönmeye gider, disk daha hızlı iner.",we:"The disk's moment of inertia (½MR²) is smaller than the ring's (MR²). Less energy goes into spinning, so the disk rolls down faster."},
{lv:3,q:"A force F(x) = 2x newtons acts from x = 0 to x = 3 m. How much work does it do?",ok:"9 J",no:["6 J","18 J","3 J"],why:"W = ∫F dx = ∫₀³ 2x dx = x² |₀³ = 9 J.",we:"W = ∫F dx = ∫₀³ 2x dx = x² from 0 to 3 = 9 J."},
{lv:3,q:"A conducting sphere carries a static charge. What is the electric field inside it?",ok:"Zero",no:["Largest at the center","The same as at the surface","It grows with distance from the center"],why:"Durgun yükte iletkenin içinde alan sıfırdır; yük yüzeyde toplanır (Gauss yasası).",we:"With static charge, the field inside a conductor is zero; the charge sits on the surface (Gauss's law)."},
]},
{id:"seviye-ileri-fizik",code:"İF",subject:"İleri Fizik",
 lvNames:{1:"F4",2:"F5"},
 placeNames:["F4","F5","F5 tamam"],
 start:{
  0:"F4 (üniversite 2. sınıf). Titreşimler, elektromanyetizma ve modern fizikle başla. Eksik temel varsa Temel Fizik F3'e dön.",
  1:"F5 (üniversite 3. sınıf). Analitik mekanik, kuantum ve istatistiksel fiziğe geç: Ders 1.",
  2:"F5 tamam. Çok iyisin. MIT OCW ödev ve sınavlarıyla derinleş."},
 source:"Lisans 2. ve 3. sınıf fizik konularına göre yazılmış özgün sorular",qs:[
{lv:1,q:"The motion x″ + 2βx′ + ω₀²x = 0 is critically damped when…",ok:"β = ω₀",no:["β < ω₀","β > ω₀","β = 0"],why:"β = ω₀ kritik sönüm, β < ω₀ zayıf sönüm (salınır), β > ω₀ aşırı sönüm.",we:"β = ω₀ is critical damping, β < ω₀ is underdamped (it oscillates), β > ω₀ is overdamped."},
{lv:1,q:"Gauss's law in differential form says ∇·E equals…",ok:"ρ/ε₀",no:["0 everywhere","−∂B/∂t","μ₀J"],why:"∇·E = ρ/ε₀. −∂B/∂t, ∇×E'nin (Faraday) karşılığıdır.",we:"∇·E = ρ/ε₀. −∂B/∂t belongs to ∇×E (Faraday's law)."},
{lv:1,q:"Which equation is Faraday's law in differential form?",ok:"∇×E = −∂B/∂t",no:["∇·E = −∂B/∂t","∇×B = −∂E/∂t","∇·B = ρ/ε₀"],why:"Değişen manyetik alan, dönen (curl'lü) bir elektrik alan oluşturur.",we:"A changing magnetic field creates a curling electric field."},
{lv:1,q:"What is the de Broglie wavelength of a particle with momentum p?",ok:"h/p",no:["h·p","p/h","h/(mc)"],why:"λ = h/p. h/(mc), Compton dalga boyudur.",we:"λ = h/p. h/(mc) is the Compton wavelength."},
{lv:1,q:"A clock moves at v = 0.6c. What is the Lorentz factor γ?",ok:"1.25",no:["1.6","0.8","1.67"],why:"γ = 1/√(1 − 0.36) = 1/0.8 = 1.25.",we:"γ = 1/√(1 − 0.36) = 1/0.8 = 1.25."},
{lv:1,q:"The Fourier series of an odd function contains only…",ok:"sine terms",no:["cosine terms","a constant term","both sine and cosine terms"],why:"sin tek, cos çift fonksiyondur. Tek fonksiyonda sabit ve cos katsayıları sıfır olur.",we:"sin is odd and cos is even. For an odd function, the constant and cosine coefficients are zero."},
{lv:2,q:"The Lagrangian of a system is defined as…",ok:"L = T − V",no:["L = T + V","L = V − T","L = T·V"],why:"L = T − V. T + V genelde Hamiltonyen'dir (toplam enerji).",we:"L = T − V. T + V is usually the Hamiltonian (total energy)."},
{lv:2,q:"The Lagrangian does not depend on a coordinate q (q is cyclic). What follows?",ok:"The momentum conjugate to q is conserved",no:["q̇ is zero","Energy is not conserved","q stays constant"],why:"∂L/∂q = 0 ise Euler–Lagrange denklemi d/dt(∂L/∂q̇) = 0 verir: p_q korunur.",we:"If ∂L/∂q = 0, the Euler–Lagrange equation gives d/dt(∂L/∂q̇) = 0, so p_q is conserved."},
{lv:2,q:"In an infinite square well, how do the energy levels depend on n?",ok:"Eₙ ∝ n²",no:["Eₙ ∝ n","Eₙ ∝ √n","Eₙ ∝ 1/n²"],why:"Eₙ = n²π²ħ²/(2ma²). 1/n² hidrojen atomudur.",we:"Eₙ = n²π²ħ²/(2ma²). 1/n² is the hydrogen atom."},
{lv:2,q:"What is the commutator [x, p]?",ok:"iħ",no:["0","−iħ","ħ"],why:"Kanonik komütasyon bağıntısı: [x, p] = iħ. Belirsizlik ilkesi buradan gelir.",we:"The canonical commutation relation is [x, p] = iħ. The uncertainty principle comes from it."},
{lv:2,q:"What is the ground state energy of the quantum harmonic oscillator?",ok:"ħω/2",no:["0","ħω","3ħω/2"],why:"Eₙ = (n + ½)ħω. n = 0'da bile enerji sıfır değil (sıfır nokta enerjisi).",we:"Eₙ = (n + ½)ħω. Even at n = 0 the energy is not zero (zero-point energy)."},
{lv:2,q:"In the canonical ensemble, the probability of a state with energy E is proportional to…",ok:"e^(−E/kT)",no:["e^(E/kT)","E/kT","1/E"],why:"Boltzmann faktörü: yüksek enerjili durumlar üstel olarak daha az olasıdır.",we:"Boltzmann factor: high-energy states are exponentially less likely."},
{lv:2,q:"You measure S_z for a spin-½ particle. What results are possible?",ok:"+ħ/2 or −ħ/2",no:["Any value between −ħ/2 and +ħ/2","0 or ħ","Only +ħ/2"],why:"Spin-½'de S_z'nin sadece iki öz değeri vardır: ±ħ/2.",we:"For spin-½, S_z has only two eigenvalues: ±ħ/2."},
]},
];

export const PHYSICS_QUIZZES = [
{id:"fizik-1",code:"FZ",subject:"Temel Fizik",level:1,lesson:"Ders 1",title:"Units, speed and vectors",qs:[
{q:"How many meters are in 1 km?",ok:"1000",no:["100","10,000","10"],why:"kilo = 1000.",we:"kilo = 1000."},
{q:"A car moves at 72 km/h. What is that in m/s?",ok:"20 m/s",no:["72 m/s","7.2 m/s","200 m/s"],why:"km/h'yi m/s'ye çevirmek için 3,6'ya böl: 72 ÷ 3,6 = 20.",we:"To change km/h to m/s, divide by 3.6: 72 ÷ 3.6 = 20."},
{q:"What is the difference between speed and velocity?",ok:"Velocity also has a direction",no:["Speed also has a direction","They are always different numbers","Velocity is only for cars"],why:"Hız (velocity) vektördür: büyüklük + yön. Sürat (speed) sadece büyüklük.",we:"Velocity is a vector: size + direction. Speed is only the size."},
{q:"You walk 3 m east, then 4 m north. How far are you from where you started?",ok:"5 m",no:["7 m","1 m","12 m"],why:"Yer değiştirme bir vektör: √(3² + 4²) = 5 m. Aldığın yol 7 m.",we:"Displacement is a vector: √(3² + 4²) = 5 m. The distance you walked is 7 m."},
{q:"Which of these is a vector?",ok:"Acceleration",no:["Mass","Temperature","Time"],why:"İvmenin yönü var. Kütle, sıcaklık ve zaman skalerdir.",we:"Acceleration has a direction. Mass, temperature and time are scalars."},
{q:"A car goes from 0 to 20 m/s in 4 s. What is its average acceleration?",ok:"5 m/s²",no:["80 m/s²","4 m/s²","16 m/s²"],why:"a = Δv ÷ Δt = 20 ÷ 4 = 5 m/s².",we:"a = Δv ÷ Δt = 20 ÷ 4 = 5 m/s²."}]},
{id:"ileri-fizik-1",code:"İF",subject:"İleri Fizik",level:2,lesson:"Ders 1",title:"Lagrangian mechanics: first steps",qs:[
{q:"Which is the Euler–Lagrange equation?",ok:"d/dt(∂L/∂q̇) − ∂L/∂q = 0",no:["∂L/∂q̇ + ∂L/∂q = 0","d/dt(∂L/∂q) − ∂L/∂q̇ = 0","∂L/∂t = 0"],why:"Her genelleştirilmiş koordinat q için bir denklem yazılır.",we:"You write one equation for each generalized coordinate q."},
{q:"For L = ½mẋ² − ½kx², what is the equation of motion?",ok:"mẍ = −kx",no:["mẍ = kx","mẋ = −kx","ẍ = 0"],why:"∂L/∂ẋ = mẋ, ∂L/∂x = −kx → mẍ + kx = 0. Bu basit harmonik hareket.",we:"∂L/∂ẋ = mẋ and ∂L/∂x = −kx, so mẍ + kx = 0. This is simple harmonic motion."},
{q:"How many generalized coordinates does a simple pendulum (fixed length, swinging in a plane) need?",ok:"1 (the angle θ)",no:["2 (x and y)","3 (x, y and z)","0"],why:"Sabit uzunluk bir kısıt: x ve y, θ ile belirlenir. Tek serbestlik derecesi.",we:"The fixed length is a constraint: x and y depend on θ. One degree of freedom."},
{q:"Noether's theorem: if the laws do not change with time, what is conserved?",ok:"Energy",no:["Linear momentum","Angular momentum","Electric charge"],why:"Zamanda öteleme → enerji, uzayda öteleme → momentum, dönme → açısal momentum.",we:"Time translation → energy, space translation → momentum, rotation → angular momentum."},
{q:"How is the Hamiltonian built from the Lagrangian?",ok:"H = Σ pq̇ − L",no:["H = L − Σ pq̇","H = Σ pq̇ + L","H = ∂L/∂t"],why:"Legendre dönüşümü. Çoğu sistemde H = T + V çıkar.",we:"This is a Legendre transform. For most systems H = T + V."},
{q:"In Hamilton's equations, q̇ equals…",ok:"∂H/∂p",no:["−∂H/∂p","∂H/∂q","−∂H/∂q"],why:"q̇ = ∂H/∂p ve ṗ = −∂H/∂q.",we:"q̇ = ∂H/∂p and ṗ = −∂H/∂q."}]},
];
