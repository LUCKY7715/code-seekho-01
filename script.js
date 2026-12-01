(function(){
  // Code Seekho - script for syntax, concepts and quiz pages

  /* ---------- SYNTAX ---------- */
  var TOPICS=[
    {id:'hello',name:'Print output',note:'Every language has a way to show text on the screen. This is usually the first program you write. Output: Hello, World!'},
    {id:'var',name:'Variables',note:'A variable is a named box that stores a value. Here we store a name and an age. Output: Asha 18'},
    {id:'cond',name:'If / else',note:'A condition lets the program choose a path. Since 72 is at least 40, the program prints Pass.'},
    {id:'loop',name:'Loops',note:'A loop repeats code. This one prints the numbers 1 to 5, each on a new line.'},
    {id:'func',name:'Functions',note:'A function is a reusable block of code. add(2, 3) gives back 5.'}
  ];
  var LANGS=[{id:'py',name:'Python'},{id:'c',name:'C'},{id:'java',name:'Java'},{id:'js',name:'JavaScript'}];
  var CODE={
  hello:{
   py:'print("Hello, World!")',
   c:'#include <stdio.h>\n\nint main() {\n    printf("Hello, World!\\n");\n    return 0;\n}',
   java:'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, World!");\n    }\n}',
   js:'console.log("Hello, World!");'},
  'var':{
   py:'name = "Asha"\nage = 18\nprint(name, age)',
   c:'char name[] = "Asha";\nint age = 18;\nprintf("%s %d", name, age);',
   java:'String name = "Asha";\nint age = 18;\nSystem.out.println(name + " " + age);',
   js:'let name = "Asha";\nlet age = 18;\nconsole.log(name, age);'},
  cond:{
   py:'marks = 72\nif marks >= 40:\n    print("Pass")\nelse:\n    print("Fail")',
   c:'int marks = 72;\nif (marks >= 40) {\n    printf("Pass");\n} else {\n    printf("Fail");\n}',
   java:'int marks = 72;\nif (marks >= 40) {\n    System.out.println("Pass");\n} else {\n    System.out.println("Fail");\n}',
   js:'let marks = 72;\nif (marks >= 40) {\n  console.log("Pass");\n} else {\n  console.log("Fail");\n}'},
  loop:{
   py:'for i in range(1, 6):\n    print(i)',
   c:'for (int i = 1; i <= 5; i++) {\n    printf("%d\\n", i);\n}',
   java:'for (int i = 1; i <= 5; i++) {\n    System.out.println(i);\n}',
   js:'for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}'},
  func:{
   py:'def add(a, b):\n    return a + b\n\nprint(add(2, 3))',
   c:'int add(int a, int b) {\n    return a + b;\n}\n\n// call it: add(2, 3)',
   java:'static int add(int a, int b) {\n    return a + b;\n}\n\n// call it: add(2, 3)',
   js:'function add(a, b) {\n  return a + b;\n}\n\nconsole.log(add(2, 3));'}
  };
  var curTopic='hello',curLang='py';
  function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
  function renderSyntax(){
    if(!document.getElementById('topicTabs'))return;
    var t=document.getElementById('topicTabs'),l=document.getElementById('langTabs');
    t.innerHTML='';l.innerHTML='';
    TOPICS.forEach(function(x){
      var b=document.createElement('button');b.type='button';b.textContent=x.name;
      b.setAttribute('aria-pressed',x.id===curTopic);
      b.onclick=function(){curTopic=x.id;renderSyntax();};t.appendChild(b);
    });
    LANGS.forEach(function(x){
      var b=document.createElement('button');b.type='button';b.textContent=x.name;
      b.setAttribute('aria-pressed',x.id===curLang);
      b.onclick=function(){curLang=x.id;renderSyntax();};l.appendChild(b);
    });
    document.getElementById('codeOut').innerHTML=esc(CODE[curTopic][curLang]);
    var tp=TOPICS.filter(function(x){return x.id===curTopic;})[0];
    document.getElementById('explainOut').textContent=tp.note;
  }
  var copyBtn=document.getElementById('copyBtn');
  if(copyBtn)copyBtn.onclick=function(){
    var btn=this,txt=CODE[curTopic][curLang];
    function done(){btn.textContent='Copied';setTimeout(function(){btn.textContent='Copy code';},1500);}
    try{navigator.clipboard.writeText(txt).then(done,function(){btn.textContent='Select and copy manually';});}
    catch(e){btn.textContent='Select and copy manually';}
  };

  /* ---------- CONCEPTS ---------- */
  var CONCEPTS=[
   {t:'Variables',d:'A variable stores data that your program can use and change later.',c:'price = 250\nprice = price + 50\nprint(price)   # 300'},
   {t:'Data types',d:'Every value has a type: whole numbers (int), decimals (float), text (string) and true/false (boolean).',c:'a = 10        # int\nb = 3.14      # float\nc = "Hello"   # string\nd = True      # boolean'},
   {t:'Conditions',d:'Conditions let a program take decisions using if, elif and else.',c:'temp = 35\nif temp > 30:\n    print("Hot day")\nelif temp > 20:\n    print("Nice day")\nelse:\n    print("Cold day")'},
   {t:'Loops',d:'Loops repeat work. Use a for loop when you know how many times, and a while loop when you repeat until something changes.',c:'count = 1\nwhile count <= 3:\n    print("Round", count)\n    count += 1'},
   {t:'Functions',d:'A function groups code under one name so you can reuse it. It can take inputs (parameters) and return a result.',c:'def square(n):\n    return n * n\n\nprint(square(4))   # 16'},
   {t:'Arrays and lists',d:'A list stores many values in one variable. Items are counted from index 0.',c:'fruits = ["apple", "mango", "banana"]\nprint(fruits[0])      # apple\nfruits.append("kiwi")\nprint(len(fruits))    # 4'},
   {t:'Object-oriented programming',d:'OOP organizes code into classes (blueprints) and objects (things made from the blueprint). Objects hold data and have actions.',c:'class Student:\n    def __init__(self, name):\n        self.name = name\n    def greet(self):\n        print("Hi, I am", self.name)\n\ns = Student("Asha")\ns.greet()'}
  ];
  var cl=document.getElementById('conceptList');
  if(cl)CONCEPTS.forEach(function(c){
    var d=document.createElement('details');
    d.innerHTML='<summary>'+c.t+'</summary><div class="body"><p>'+c.d+'</p><pre class="code">'+esc(c.c)+'</pre></div>';
    cl.appendChild(d);
  });

  /* ---------- QUIZ ---------- */
  var QS=[
   {q:'Which language is often recommended as the easiest first language?',o:['C','Python','Assembly','Java'],a:1,e:'Python has simple, readable syntax.'},
   {q:'What does a variable do?',o:['Repeats code','Stores a value','Draws a page','Deletes a file'],a:1,e:'A variable is a named place to store a value.'},
   {q:'Which line prints text in Python?',o:['echo("Hi")','console.log("Hi")','print("Hi")','printf("Hi")'],a:2,e:'Python uses print().'},
   {q:'Which language mainly makes websites interactive in the browser?',o:['JavaScript','C','Python','SQL'],a:0,e:'Browsers run JavaScript.'},
   {q:'What does a loop do?',o:['Stops the program','Repeats a block of code','Defines a class','Stores text only'],a:1,e:'Loops repeat code until a condition ends.'},
   {q:'In most languages, the first item of a list or array has index:',o:['1','-1','0','10'],a:2,e:'Counting starts from 0.'},
   {q:'Which keyword defines a function in Python?',o:['function','define','def','fun'],a:2,e:'Python uses def to define a function.'},
   {q:'Which language is known for “write once, run anywhere” using the JVM?',o:['Java','C','Python','PHP'],a:0,e:'Java compiles to bytecode that runs on the JVM.'},
   {q:'What is the output of: print(2 + 3 * 2)?',o:['10','8','7','12'],a:1,e:'Multiplication happens first: 3 * 2 = 6, then 2 + 6 = 8.'},
   {q:'A blueprint used to create objects is called a:',o:['Loop','Variable','Class','Comment'],a:2,e:'A class is the blueprint, and objects are made from it.'}
  ];
  var qi=0,score=0,answered=false;
  var box=document.getElementById('quizBox');
  function showQ(){
    answered=false;var q=QS[qi];
    var h='<div class="progress" aria-hidden="true"><i style="width:'+(qi/QS.length*100)+'%"></i></div>';
    h+='<p>Question '+(qi+1)+' of '+QS.length+'</p><h3>'+esc(q.q)+'</h3><div id="opts"></div><div class="fb" id="fb" aria-live="polite"></div><button class="btn" id="nextBtn" type="button" style="display:none"></button>';
    box.innerHTML=h;
    var oe=document.getElementById('opts');
    q.o.forEach(function(txt,i){
      var b=document.createElement('button');b.type='button';b.className='opt';b.textContent=txt;
      b.onclick=function(){pick(i);};oe.appendChild(b);
    });
  }
  function pick(i){
    if(answered)return;answered=true;
    var q=QS[qi],bs=document.querySelectorAll('.opt');
    bs.forEach(function(b,k){b.disabled=true;if(k===q.a)b.classList.add('right');else if(k===i)b.classList.add('wrong');});
    var fb=document.getElementById('fb');
    if(i===q.a){score++;fb.textContent='Correct. '+q.e;fb.style.color='var(--good)';}
    else{fb.textContent='Not quite. '+q.e;fb.style.color='var(--bad)';}
    var nb=document.getElementById('nextBtn');
    nb.style.display='inline-block';
    nb.textContent=(qi===QS.length-1)?'See my score':'Next question';
    nb.onclick=function(){qi++;if(qi<QS.length)showQ();else showResult();};
    nb.focus();
  }
  function showResult(){
    var msg=score>=9?'Excellent work.':score>=6?'Good job. Revise the Concepts page once more.':'Keep going. Read the Concepts and Syntax pages, then try again.';
    box.innerHTML='<div class="progress"><i style="width:100%"></i></div><h3>Your score</h3><div class="score">'+score+' / '+QS.length+'</div><p>'+msg+'</p><div class="row"><button class="btn" id="again" type="button">Try again</button><a class="btn alt" href="#concepts">Review concepts</a></div>';
    document.getElementById('again').onclick=function(){qi=0;score=0;showQ();};
  }

  renderSyntax();
  if(box)showQ();
})();
