import { useState } from "react";
import { EquipmentList } from "./components/EquipmentList";
import { loadItems, saveItems } from "./data/store";
import { addItem, borrowItem, listAvailable, removeItem, returnItem } from "./domain/borrowRules";
import type { Equipment } from "./types";
import { AddForm } from "./components/AddForm";
import { useDocumentTitle } from "./hooks/useDocumentTitle";



export default function App() {
  const [items, setItems] = useState<Equipment[]>(loadItems);

  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(true);

  useDocumentTitle(`ว่าง ${listAvailable(items).length} ชิ้น`);
  
  function handleBorrow(id: number) {
    try {
      const next = borrowItem(items, id, "ก้อง");
      setItems(next);
      saveItems(next);
      setMessage("");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "ยืมอุปกรณ์ไม่สำเร็จ");
    }
  }

  function handleReturn(id: number) {
    const next = returnItem(items, id);
    setItems(next);
    saveItems(next);
    setMessage("");
  }

  function handleRemove(id: number) {
    const next = removeItem(items, id);
    setItems(next);
    saveItems(next);
    setMessage("");
  }

  function handleAdd(name: string): boolean {
    try {
      const next = addItem(items, name);
      setItems(next);
      saveItems(next);
      setMessage("");
      return true;
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "เพิ่มอุปกรณ์ไม่สำเร็จ");
      return false;
    }
  }

  return (
    <main>
      <h1>ระบบยืมคืนอุปกรณ์</h1>
      <button type="button" onClick={() => setOpen(!open)}>
        {open ? "ซ่อนฟอร์ม" : "เปิดฟอร์ม"}
      </button>
      {open && <AddForm onAdd={handleAdd} />}
      {message && <p role="alert">{message}</p>}
      <EquipmentList
        items={items}
        onBorrow={handleBorrow}
        onReturn={handleReturn}
        onRemove={handleRemove}
        onAdd={handleAdd} 
      />
      <p>มีอุปกรณ์ {items.length} รายการ · ว่าง {listAvailable(items).length}</p>
    </main>
  );
}