const express = require('express');
    const app =express();
    const cors =require('cors');

    app.use(cors());
    app.use(express.json());
    const port =3000;

    app.get('/',(req,res)=>{
        res.send('librery management server')

    });

    const books=[
        { id:1, name:'data structure algorithm', subjectCode:'1001',publisher:'cooper' },
        { id:2, name:'network administrator', subjectCode:'1002',publisher:'john' },
        { id:3, name:'C++', subjectCode:'1003',publisher:'dhan man' },
        { id:4, name:'python', subjectCode:'1004',publisher:'cobra' },
        { id:5, name:'app development project', subjectCode:'1005',publisher:'doper' },
    ]

    app.get('/books',(req,res)=>{
        res.send(books)
    });

    app.post('/books',(req,res)=>{
        console.log('post method called', req.body);
        const newBook=req.body;
        newBook.id=books.length + 1;
        books.push(newBook);
        res.send(newBook)
    })

    app.listen(port,()=>{
        console.log(`testing app listening on port ${port}`)
    });
