import arrayMyScills from '../app'

test(' Проверка работоспособности функции arrayMyScills', () => {
const character = {
  name: 'Лучник',
  type: 'Bowman',
  health: 50,
  level: 3,
  attack: 40,
  defence: 10,
  special: [
    {
      id: 8,
      name: 'Двойной выстрел',
      icon: 'http://...',
      description: 'Двойной выстрел наносит двойной урон'
    }, 
    {
      id: 9,
      name: 'Нокаутирующий удар',
      icon: 'http://...'
      // <- обратите внимание, описание "засекречено"
    },
    {
      id: 10,
      name: 'Двойной выстрел',
      icon: 'http://...',
      description: 'Двойной выстрел наносит двойной урон'
    }
  ]	
}

  const x = arrayMyScills(character);
    
 const y = [
  [
    { id: 8 },
    { name: 'Двойной выстрел' },
    { icon: 'http://...' },
    { description: 'Двойной выстрел наносит двойной урон' }
  ],
  [
    { id: 9 },
    { name: 'Нокаутирующий удар' },
    { icon: 'http://...' },
    { description: 'Описание недоступно' }
  ],
  [
    { id: 10 },
    { name: 'Двойной выстрел' },
    { icon: 'http://...' },
    { description: 'Двойной выстрел наносит двойной урон' }
  ]
]

  expect(x).toEqual(y);

  });