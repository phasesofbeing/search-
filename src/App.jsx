import { useState } from 'react';

const PRODUCTS = [
  { category: 'Фрукты', price: '100 p', stocked: true, name: 'Яблоки' },
  { category: 'Фрукты', price: '150 p', stocked: true, name: 'Груши' },
  { category: 'Фрукты', price: '180 p', stocked: false, name: 'Мандарины' },
  { category: 'Овощи', price: '45 p', stocked: true, name: 'Картофель' },
  { category: 'Овощи', price: '35 p', stocked: false, name: 'Капуста' },
  { category: 'Овощи', price: '30 p', stocked: true, name: 'Морковь' },
  { category: 'Ягоды', price: '250 p', stocked: true, name: 'Клубника' },
  { category: 'Ягоды', price: '200 p', stocked: true, name: 'Малина' },
  { category: 'Ягоды', price: '220 p', stocked: false, name: 'Черника' },
  { category: 'Ягоды', price: '180 p', stocked: true, name: 'Ежевика' }
];

export default function App() {
  const [filterText, setFilterText] = useState('');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [showFruits, setShowFruits] = useState(true);
  const [showVegetables, setShowVegetables] = useState(true);
  const [showBerries, setShowBerries] = useState(true);

  const filtered = PRODUCTS.filter(product => {
    const matchText = product.name
      .toLowerCase()
      .includes(filterText.toLowerCase());

    const matchStock = !inStockOnly || product.stocked;

    const matchCategory =
      (!showFruits && !showVegetables && !showBerries) ||
      (product.category === 'Фрукты' && showFruits) ||
      (product.category === 'Овощи' && showVegetables) ||
      (product.category === 'Ягоды' && showBerries);

    return matchText && matchStock && matchCategory;
  });

  const grouped = filtered.reduce((acc, product) => {
    acc[product.category] ??= [];
    acc[product.category].push(product);
    return acc;
  }, {});

  return (
    <div>
      <form style={{ display: 'flex', justifyContent: 'space-between'}}>
        <input
          placeholder="Найти..."
          value={filterText}
          onChange={e => setFilterText(e.target.value)}
        />
        <label>
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={e => setInStockOnly(e.target.checked)}
          />
          {' '}Только в наличии
        </label>
        <label>
          <input
            type="checkbox"
            checked={showFruits}
            onChange={e => setShowFruits(e.target.checked)}
          />
          {' '}Фрукты
        </label>
        <label>
          <input
            type="checkbox"
            checked={showVegetables}
            onChange={e => setShowVegetables(e.target.checked)}
          />
          {' '}Овощи
        </label>
        <label>
          <input
            type="checkbox"
            checked={showBerries}
            onChange={e => setShowBerries(e.target.checked)}
          />
          {' '}Ягоды
        </label>
      </form>
      <div style={{ margin: '10px 0', fontSize: '14px' }}>
        Найдено: {filtered.length} товаров
      </div>
      <table style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr style={{ backgroundColor: '#f2f2f2' }}>
            <th style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Название</th>
            <th style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Цена</th>
            <th style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Статус</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(grouped).map(([category, products]) => [
            <tr key={`${category}-header`} style={{ backgroundColor: '#e8f4f8' }}>
              <th 
                colSpan="3" 
                style={{ 
                  border: '1px solid #ddd', 
                  padding: '10px', 
                  textAlign: 'left',
                  fontWeight: 'bold'
                }}
              >
                {category}
              </th>
            </tr>,
            ...products.map(({ name, price, stocked }) => (
              <tr key={name}>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                  {name}
                </td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                  {price}
                </td>
                <td style={{ 
                  border: '1px solid #ddd', 
                  padding: '8px',
                  color: stocked ? 'green' : 'red',
                  fontWeight: 'bold'
                }}>
                  {stocked ? 'В наличии' : 'Нет в наличии'}
                </td>
              </tr>
            ))
          ])}
        </tbody>
      </table>
    </div>
  );
}