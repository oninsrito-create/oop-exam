// ========== LOGIN ==========
if (document.getElementById("loginForm")) {
    document.getElementById("loginForm").addEventListener("submit", e => {
        e.preventDefault();
        localStorage.setItem("studentName", name.value);
        localStorage.setItem("studentId", studentId.value);
        window.location.href = "exam.html";
    });
}

// ========== EXAM ==========
const questions = [
  {
    question: "OOP ย่อมาจากอะไร",
    choices: [
      "Open Operating Program",
      "Object-Oriented Programming",
      "Online Object Program",
      "Original Oriented Process"
    ],
    answer: 1
  },
  {
    question: "แนวคิดหลักของ OOP มีกี่แนวคิด",
    choices: ["2", "3", "4", "5"],
    answer: 2
  },
  {
    question: "ข้อใดคือแนวคิดของ Encapsulation",
    choices: [
      "การเขียนโค้ดให้สั้น",
      "การซ่อนรายละเอียดข้อมูล",
      "การใช้หลายคลาส",
      "การสืบทอดคลาส"
    ],
    answer: 1
  },
  {
    question: "ข้อใดคือแนวคิดของ Inheritance",
    choices: [
      "การซ่อนข้อมูล",
      "การทำงานหลายรูปแบบ",
      "การสืบทอดคุณสมบัติจากคลาสแม่",
      "การสร้างออบเจกต์"
    ],
    answer: 2
  },
  {
    question: "Polymorphism หมายถึงข้อใด",
    choices: [
      "หนึ่งคลาสหนึ่งฟังก์ชัน",
      "ฟังก์ชันชื่อเดียวกันแต่ทำงานต่างกัน",
      "การซ่อนข้อมูล",
      "การสร้างตัวแปร"
    ],
    answer: 1
  },
  {
    question: "Class คืออะไร",
    choices: [
      "ตัวแปร",
      "แบบพิมพ์เขียวของ Object",
      "ฟังก์ชัน",
      "ไฟล์โปรแกรม"
    ],
    answer: 1
  },
  {
    question: "Object คืออะไร",
    choices: [
      "แบบพิมพ์เขียว",
      "คลาสย่อย",
      "อินสแตนซ์ของคลาส",
      "เมธอด"
    ],
    answer: 2
  },
  {
    question: "ข้อใดคือการสร้าง Object (Java)",
    choices: [
      "Car car;",
      "new Car();",
      "Car = new;",
      "create Car;"
    ],
    answer: 1
  },
  {
    question: "Attribute ของคลาสคืออะไร",
    choices: [
      "เมธอด",
      "ตัวแปรของคลาส",
      "constructor",
      "object"
    ],
    answer: 1
  },
  {
    question: "Method คืออะไร",
    choices: [
      "ตัวแปร",
      "คลาส",
      "ฟังก์ชันที่อยู่ในคลาส",
      "ออบเจกต์"
    ],
    answer: 2
  },
  {
    question: "ข้อใดเป็น Access Modifier",
    choices: ["static", "void", "private", "return"],
    answer: 2
  },
  {
    question: "private หมายถึงอะไร",
    choices: [
      "เรียกใช้ได้ทุกที่",
      "เรียกใช้ได้เฉพาะคลาสเดียวกัน",
      "เรียกใช้ได้เฉพาะแพ็กเกจ",
      "เรียกใช้ได้เฉพาะคลาสลูก"
    ],
    answer: 1
  },
  {
    question: "public หมายถึงอะไร",
    choices: [
      "เรียกใช้ได้เฉพาะคลาสเดียว",
      "เรียกใช้ได้เฉพาะแพ็กเกจ",
      "เรียกใช้ได้จากทุกที่",
      "เรียกใช้ไม่ได้"
    ],
    answer: 2
  },
  {
    question: "protected ใช้งานได้ที่ใด",
    choices: [
      "เฉพาะคลาสเดียว",
      "คลาสเดียวและคลาสลูก",
      "ทุกคลาส",
      "เฉพาะแพ็กเกจอื่น"
    ],
    answer: 1
  },
  {
    question: "Access Modifier ใดปลอดภัยที่สุด",
    choices: ["public", "protected", "default", "private"],
    answer: 3
  },
  {
    question: "Constructor คืออะไร",
    choices: [
      "เมธอดธรรมดา",
      "เมธอดที่ใช้สร้าง Object",
      "ตัวแปร",
      "คลาสย่อย"
    ],
    answer: 1
  },
  {
    question: "Constructor ต้องมีชื่อเหมือนอะไร",
    choices: ["เมธอด", "ตัวแปร", "คลาส", "แพ็กเกจ"],
    answer: 2
  },
  {
    question: "Constructor มี return type หรือไม่",
    choices: ["มีเสมอ", "ไม่มี", "แล้วแต่ภาษา", "มีเฉพาะ void"],
    answer: 1
  },
  {
    question: "Overloading คืออะไร",
    choices: [
      "การสืบทอด",
      "เมธอดชื่อเดียวกันพารามิเตอร์ต่างกัน",
      "เมธอดต่างชื่อ",
      "คลาสซ้ำ"
    ],
    answer: 1
  },
  {
    question: "Overriding ใช้กับแนวคิดใด",
    choices: [
      "Encapsulation",
      "Inheritance",
      "Abstraction",
      "Interface"
    ],
    answer: 1
  },
  {
    question: "Abstraction คืออะไร",
    choices: [
      "การซ่อนข้อมูล",
      "การแสดงเฉพาะสิ่งจำเป็น",
      "การเขียนโค้ดยาว",
      "การสร้าง object"
    ],
    answer: 1
  },
  {
    question: "abstract class สามารถสร้าง object ได้หรือไม่",
    choices: [
      "ได้",
      "ไม่ได้",
      "ได้เฉพาะบางภาษา",
      "ได้ถ้ามี constructor"
    ],
    answer: 1
  },
  {
    question: "Interface คืออะไร",
    choices: [
      "คลาสที่สมบูรณ์",
      "คลาสที่มีแต่ abstract method",
      "ตัวแปร",
      "object"
    ],
    answer: 1
  },
  {
    question: "Interface ใช้คำสั่งใด (Java)",
    choices: ["class", "abstract", "interface", "implements"],
    answer: 2
  },
  {
    question: "คลาสใช้ implements เพื่ออะไร",
    choices: [
      "สืบทอดคลาส",
      "ใช้งาน interface",
      "สร้าง object",
      "ซ่อนข้อมูล"
    ],
    answer: 1
  },
  {
    question: "ข้อใดไม่ใช่หลักการ OOP",
    choices: [
      "Encapsulation",
      "Inheritance",
      "Compilation",
      "Polymorphism"
    ],
    answer: 2
  },
  {
    question: "ถ้าต้องการป้องกันการแก้ไขข้อมูลโดยตรง ควรใช้ข้อใด",
    choices: [
      "public attribute",
      "private attribute + getter/setter",
      "static method",
      "constructor"
    ],
    answer: 1
  },
  {
    question: "Getter มีหน้าที่อะไร",
    choices: [
      "แก้ไขค่า",
      "ลบข้อมูล",
      "อ่านค่าข้อมูล",
      "สร้าง object"
    ],
    answer: 2
  },
  {
    question: "Setter มีหน้าที่อะไร",
    choices: [
      "อ่านค่า",
      "แก้ไขค่า",
      "แสดงผล",
      "สร้างคลาส"
    ],
    answer: 1
  },
  {
    question: "ข้อใดคือประโยชน์ของ OOP",
    choices: [
      "โค้ดยาวขึ้น",
      "แก้ไขยาก",
      "นำโค้ดกลับมาใช้ซ้ำได้",
      "ทำงานช้าลง"
    ],
    answer: 2
  }
];


const examDiv = document.getElementById("exam");
if (examDiv) {
  const name = localStorage.getItem("studentName");
    const id = localStorage.getItem("studentId");
if (!name || !id) {
        alert("กรุณาเข้าสู่ระบบก่อนทำข้อสอบ");
        window.location.href = "index.html";
        return;
    }

    document.getElementById("studentInfo").innerText =
        `ชื่อ: ${name} | รหัส: ${id}`;

    questions.forEach((q, i) => {
        const div = document.createElement("div");
        div.innerHTML = `
            <p>${i+1}. ${q.question}</p>
            ${q.choices.map((c,j)=>`
                <label>
                    <input type="radio" name="q${i}" value="${j}"> ${c}
                </label><br>
            `).join("")}
        `;
        examDiv.appendChild(div);
    });
}

function submitExam() {
    let score = 0;
    let answers = [];

    questions.forEach((q,i)=>{
        const s = document.querySelector(`input[name="q${i}"]:checked`);
        if (s) {
            answers.push(s.value);
            if (parseInt(s.value) === q.answer) score++;
        }
    });

    saveResult({
        name: localStorage.getItem("studentName"),
        student_id: localStorage.getItem("studentId"),
        score,
        answers
    });

    // ล้างข้อมูลผู้สอบทันที
    localStorage.clear();
}

const examForm = document.getElementById("examForm");
if (examForm) {
    examForm.addEventListener("submit", function (e) {
        e.preventDefault();   // กันรีเฟรช
        submitExam();         // เรียกฟังก์ชันตรวจข้อสอบ
    });
}