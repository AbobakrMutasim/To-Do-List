import React, { useEffect, useState } from 'react'
import Title from './components/Title';
import Form from './components/Form';
import ListItems from './components/ListItems';
import Footer from './components/Footer';

function App() {
  const [items, setItems] = useState(() => {
    const saveItems = localStorage.getItem("items");
    return saveItems ? JSON.parse(saveItems) : [];
  });

  useEffect(() => {
    localStorage.setItem("items", JSON.stringify(items));
  }, [items]);
  const [description, setDescription] = useState("");
  
  function handleAddItem(item) {
    setItems((prevItems) => [...prevItems, item])
  }

  function handleToggleItem(id) {
    setItems(items.map((item) => (item.id === id ? {...item, selected: !item.selected} : item)));
  }
  function handleDeleteItem(id){
    setItems(items.filter((item) => item.id !== id));
  }

  return (
    <main id='main'>
      <div className='container'>
        <div className='todo-list'>
          <Title />
          <Form description = {description} setDescription = {setDescription} onAddItem = {handleAddItem}/>
          <ListItems items = {items}  onToggleItem={handleToggleItem} onDeleteItem={handleDeleteItem}/>
        </div>
        <Footer />
      </div>
    </main>
  );

}
export default App;
