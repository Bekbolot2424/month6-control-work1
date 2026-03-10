import React, { useState } from 'react';
import { Card, Input, Button, List, Select, Badge } from 'antd';
import { useStore } from '../store/useStore';

export default function TodoList() {
  const { todos, addTodo, products, categories, activeCat, setCat } = useStore();
  const [text, setText] = useState('');

  const filtered = activeCat ? products.filter(p => p.categoryId === activeCat) : products;

  return (
    <div style={{ padding: 20, maxWidth: 500, margin: '0 auto' }}>
      
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <Input 
          value={text} 
          onChange={e => setText(e.target.value)} 
          placeholder="Новая задача..." 
        />
        <Button type="primary" onClick={() => { if(text) { addTodo(text); setText(''); } }}>
          +
        </Button>
      </div>

      <List 
        size="small" 
        bordered 
        dataSource={todos} 
        style={{ marginBottom: 20 }}
        renderItem={t => <List.Item style={{ justifyContent: 'center' }}>{t}</List.Item>} 
      />

      <Select
        placeholder="Все категории"
        style={{ width: '100%', marginBottom: 20 }}
        allowClear
        onChange={setCat}
        options={categories.map(c => ({ label: c.title, value: c.id }))}
      />

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {filtered.map(p => (
          <Card 
            key={p.id} 
            hoverable
            cover={<img alt={p.title} src={p.image} style={{ height: 180, objectFit: 'cover' }} />}
            actions={[
               <Badge status={p.inStock ? "success" : "error"} text={p.inStock ? "В наличии" : "Нет"} />
            ]}
          >
            <Card.Meta 
              title={p.title} 
              description={p.description} 
              style={{ textAlign: 'center' }}
            />
            <div style={{ textAlign: 'center', marginTop: 10, fontWeight: 'bold', fontSize: 18 }}>
              ${p.price}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}