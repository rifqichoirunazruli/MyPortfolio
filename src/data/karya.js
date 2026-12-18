// Order here = order on the page (matches the Drive folder numbers, 0 to 12).
// One video: [title, Google Drive file ID, width/height ratio]
const L = 16 / 9, P = 9 / 16;

export const karya = [
  { slug: 'astra', klien: 'Astra', jenis: 'brand', video: [
    ['Opening Gelora Insan Astra', '1rKzwMwMu4D3MWGjfz147YGtlvplPYTUC', L],
    ['Teaser Closing Gelora Insan Astra', '1yI2E7rlAf6jlzOYHwEMfTc-44fxVZZ-J', L],
  ] },
  { slug: 'paddle-pop', klien: 'Paddle Pop', jenis: 'brand', video: [
    ['Paddle Pop dan Jumbo', '18HSewbDjle9qdIuHI8ISdA-rl24P296F', L],
    ['Paddle Pop Game On', '1GkSyFeZZmRGwRBVoJ91jX6Y9vdbXV3IU', L],
  ] },
  { slug: 'kementerian-umkm', klien: 'Kementerian UMKM', jenis: 'pemerintah', video: [
    ['Bumper Opening EHub', '13KEawqACrjPlTqbWfKlvKzek-__244EX', 3.2],
    ['Bumper Speaker: Shahnaz Haque', '1YuR0fkyops3-oflPM5yEoSW7wYUVetLB', 3.43],
    ['Bumper Speaker: Siti Azizah', '1biY88NbLZPpfltJ8cqlygti_yBJwg0LE', 3.43],
    ['EHub Jakarta Raya 2025', '1xXGngJIhqbMcgUs7cynCFXueG4CuGdur', P],
    ['EHub Bali Day 1, Fashionpreneur', '1C3TGa7HovvwWvzzCDyGW--3tKxeJj5P2', P],
    ['EHub Bali Day 2, Agripreneur', '1m1OZydXq_OjUx3qCC9yyaPXzm68y7Gxz', P],
    ['EHub Yogyakarta II, 26 April 2024', '1YSLo9TRwzv-SzxRDoZu4S3MwMcAqvGQz', P],
    ['EHub Jakarta Raya I', '1W6iALnUMVik6496vB1Wt0N18QAjgPowb', P],
    ['EHub Yogyakarta Goes to Campus UGM', '1S_6iuxTa8zaLHoJhdF6dk1Ho5riI-EPc', P],
    ['EHub FGD Bandung', '1clmKc7wLnFcFjRxshZYspMuRrsp86k5F', P],
  ] },
  { slug: 'richeese', klien: 'Richeese', jenis: 'brand', video: [
    ['Fire Chicken Challenge', '1qnQIiXJFBPLaA3zfHnNbOOCJmIcQmbao', P],
  ] },
  { slug: 'acg-school', klien: 'ACG International School Jakarta', jenis: 'pendidikan', video: [
    ['Graduation ACG School', '1zjZltgVZXdzdGlbUDYjm9ihiJHCLB0O0', L],
    ['ASAC Basketball Competition', '1z_LyvrHe9lcAtMO_QFb58jIndDUXacwP', L],
    ['ACG Festival Barbeque', '1HHPrBSY3IMwrAYJCvcT4S4ON0LX7_CeC', L],
    ['ACG Graduation', '19C_V7Qln1lBWYNDqie1KXlS6ZtaxE5uG', L],
  ] },
  { slug: 'universitas-indonesia', klien: 'Universitas Indonesia', jenis: 'pendidikan', video: [
    ['Bumper Opening icLave FHUI', '1TnZ4SYokEtqGbNnB7sKUL5YTeJAC5IX-', 2.34],
    ['Company Profile UKK FTUI (English)', '1gWb0sHgB99_6of13uvHLhcRd4aBetkjg', L],
    ['Sumpah Dokter FKG UI, 24 September 2024', '1IdtjM2rpBZRH7uwWwT7PaTU9wXj7FSDF', L],
    ['Sumpah Dokter FKG UI, 28 Juni 2024', '1kbXKZyji9RKmpXcjoXPb-lm2Q4b_qarO', L],
    ['Sumpah Dokter FKG UI, 1 Desember 2023', '1VQsgov1aSWkZMP3WSvevKQirhw8CN5gl', L],
    ['Sumpah Dokter FKG UI, 20 Februari 2024', '19eipsRt2jvVwVCyKVnbZqvNiUuMqkYwt', L],
  ] },
  { slug: 'institut-pertanian-bogor', klien: 'Institut Pertanian Bogor', jenis: 'pendidikan', video: [
    ['Dies Natalis Fateta IPB, 5 Oktober 2024', '1-zqEbwaTnI2zgCPHpXt23GZhTkHt7LpG', L],
  ] },
  { slug: 'universitas-moestopo', klien: 'Universitas Prof. Dr. Moestopo (Beragama)', jenis: 'pendidikan', video: [
    ['Sumpah Dokter FKG 2025', '1jEYhZOiAS1sDiEr9AJfIymREtKws7Z1t', L],
    ['Sumpah Dokter FKG, 3 Juli 2024', '1w5nDWm1isSLrMY9CitU6gvKdOz19D5kt', L],
    ['Sumpah Dokter FKG, 27 Februari 2024', '1AYzZ_nR_gZFTQmPXWy6EAB8zeXCGcZGJ', L],
    ['Sumpah Dokter FKG, 24 September 2024', '138vOIZcJA2VLp0dLgsNTKuqTdv2G8rjf', L],
  ] },
  { slug: 'universitas-trisakti', klien: 'Universitas Trisakti', jenis: 'pendidikan', video: [
    ['Sumpah Dokter Universitas Trisakti', '1e7KX_LDO5duIuIBa_IRREg0hDRnIXvzR', L],
  ] },
  { slug: 'pln', klien: 'PLN', jenis: 'pemerintah', video: [
    ['PLN Makassar', '1BGzk7hcvTf_-b9G5TlqH6qbjYuC2Ogvh', L],
  ] },
  { slug: 'elephant-gypsum', klien: 'Elephant Gypsum', jenis: 'brand', video: [
    ['Awarding Elephant Gypsum, 26 Oktober 2024', '1y79jDY_UQb8mJTOOtmzKDfAjjTnSe-Rx', L],
  ] },
  { slug: 'politeknik-negeri-jakarta', klien: 'Politeknik Negeri Jakarta', jenis: 'pendidikan', video: [
    ['After Movie PKKP PNJ 2023', '1ZslfDeOFWMju83BjxKNkBwt3PoGQDKul', L],
    ['After Movie Pandora Fest 2021', '1RNETfwmrX3uLfzX0EV2GesN3IwgSepsW', L],
    ['Twibbon PKKP PNJ 2021', '1qlAUZ_YX3wlERHFVTkt98NddOtsxNPet', 1],
    ['Open Recruitment BEM PNJ 2021/2022', '1ilwEbAOTiVxi1ImddSoFgWBwDShtxXWY', L],
  ] },
  { slug: 'universitas-bakrie', klien: 'Universitas Bakrie', jenis: 'pendidikan', video: [
    ['Behind the Scene Wisuda 2023', '1j3bnNmoenVZHOkSQ5tNp2QsURatC_5aw', L],
  ] },
];
