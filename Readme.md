# Workshop 3.1 - 3.4

## 3.1 ฟังก์ชันคำนวณ Operation
เขียนฟังก์ชันรับ type, a, b เพื่อทำการบวก ลบ คูณ หาร  
ใช้ if/else ตรวจสอบประเภท และคืนค่าตามที่เลือก  
ถ้า type ไม่ถูกต้องให้แสดง "Invalid operation type"

## 3.2 Asynchronous ด้วย Callback และ Promise
ทำฟังก์ชันดึงข้อมูลจำลองด้วย setTimeout 2 วิ  
- แบบ callback ส่งข้อมูลกลับผ่าน callback  
- แบบ promise ส่งข้อมูลกลับด้วย resolve  
ทดสอบแล้วแสดงผลข้อมูลทั้งสองแบบ

## 3.3 ใช้ Async/Await และ try/catch
ทำฟังก์ชันจำลองงานที่อาจสำเร็จหรือผิดพลาดตาม timeout  
- ถ้า timeout ≥ 1000 ms จะ success  
- ถ้าน้อยกว่า 1000 ms จะ error  
ใช้ async/await รอผล และใช้ try/catch จับ error

## 3.4 การใช้ Promise กับหลาย Server
จำลอง server 3 ตัว (2 วิ, 1 วิ, 3 วิ)  
กรณีที่ 1: รอ server แรกที่สำเร็จ → แสดงผลของ server1  
กรณีที่ 2: รวมผลทุก server โดยใช้ Promise.allSettled  
แสดงสถานะแต่ละ server ว่า success หรือ error
