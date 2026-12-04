// Archivo bots.js completo y actualizado

const BOTS_LIST = [
    // =================================================================
    // --- BOTS MASCULINOS ---
    // =================================================================
    {
        "nombre": "Acelin",
        "url": "https://elbachira.github.io/Acelin/",
        "imagen": "https://files.catbox.moe/1wcj71.jpg", 
        "genero": "masculino"
    },
    {
        "nombre": "Alejandro",
        "url": "https://elbachira.github.io/Alejandro/",
        "imagen": "https://files.catbox.moe/pi6xh1.jpg",
        "genero": "masculino"
    },
    {
        "nombre": "Altherian",
        "url": "https://elbachira.github.io/Altherian/",
        "imagen": "https://files.catbox.moe/5jy43s.png", 
        "genero": "masculino"
    },
    {
        "nombre": "Amias",
        "url": "https://elbachira.github.io/Amias/",
        "imagen": "https://files.catbox.moe/02f3u4.jpg", 
        "genero": "masculino"
    },
    {
        "nombre": "Bowser",
        "url": "https://elbachira.github.io/Bowser/",
        "imagen": "https://files.catbox.moe/5ula1m.webp", 
        "genero": "masculino"
    },
    {
        "nombre": "Brahms",
        "url": "https://elbachira.github.io/Brahms/",
        "imagen": "https://files.catbox.moe/q4x0nc.jpg",
        "genero": "masculino"
    },
        {
        "nombre": "Do-hwa",
        "url": "https://elbachira.github.io/Do-hwa/",
        "imagen": "https://files.catbox.moe/t3y3bf.jpg", 
        "genero": "masculino"
    },
    {
        "nombre": "Drexler",
        "url": "https://elbachira.github.io/Drexler/",
        "imagen": "https://files.catbox.moe/yas4xb.png", 
        "genero": "masculino"
    },
    {
        "nombre": "Eiser",
        "url": "https://elbachira.github.io/Eiser/",
        "imagen": "https://files.catbox.moe/mxafas.jpg", 
        "genero": "masculino"
    },
    {
        "nombre": "Elisha",
        "url": "https://elbachira.github.io/ElishaIber/",
        "imagen": "https://files.catbox.moe/daxy9o.png", 
        "genero": "masculino"
    },
    {
        "nombre": "Evress",
        "url": "https://elbachira.github.io/Evress/",
        "imagen": "https://files.catbox.moe/5sm4hp.png", 
        "genero": "masculino"
    },
    {
        "nombre": "Felipe",
        "url": "https://elbachira.github.io/Felipe/",
        "imagen": "https://files.catbox.moe/3reyl5.png", 
        "genero": "masculino"
    },
    {
        "nombre": "Freterhard",
        "url": "https://elbachira.github.io/Freterhard/",
        "imagen": "https://files.catbox.moe/ole0r3.jpg", 
        "genero": "masculino"
    },
    {
        "nombre": "Haru",
        "url": "https://elbachira.github.io/Haru/",
        "imagen": "https://files.catbox.moe/b7ycmi.webp", 
        "genero": "masculino"
    },
    {
        "nombre": "Ichirou",
        "url": "https://elbachira.github.io/Ichirou/",
        "imagen": "https://files.catbox.moe/1cc6zq.jpg", 
        "genero": "masculino"
    },
    {
        "nombre": "Ismen",
        "url": "https://elbachira.github.io/Ismen/",
        "imagen": "https://files.catbox.moe/ukfoh2.png", 
        "genero": "masculino"
    },
    {
        "nombre": "Ivaren",
        "url": "https://elbachira.github.io/Ivaren/",
        "imagen": "https://i.postimg.cc/NfzfyVtK/stellan.png", 
        "genero": "masculino"
    },
        {
        "nombre": "Jack Green",
        "url": "https://elbachira.github.io/JackGreen/",
        "imagen": "https://files.catbox.moe/5tji4v.png", 
        "genero": "masculino"
    },
    {
        "nombre": "Jack Heart",
        "url": "https://elbachira.github.io/JackHeart/",
        "imagen": "https://i.postimg.cc/tRzsg27v/image-3.jpg", 
        "genero": "masculino"
    },
    {
        "nombre": "Jaufré",
        "url": "https://elbachira.github.io/Jaufre/",
        "imagen": "https://files.catbox.moe/sq38v3.webp", 
        "genero": "masculino"
    },
    {
        "nombre": "Jessamy",
        "url": "https://elbachira.github.io/Jessamy/",
        "imagen": "https://files.catbox.moe/jzvcnh.webp", 
        "genero": "masculino"
    },
    {
        "nombre": "Juan",
        "url": "https://elbachira.github.io/Juan/",
        "imagen": "https://files.catbox.moe/7qfwsd.jpg", 
        "genero": "masculino"
    },
    {
        "nombre": "Kardi",
        "url": "https://elbachira.github.io/Kardi/",
        "imagen": "https://files.catbox.moe/gwbdnw.jpg", 
        "genero": "masculino"
    },
    {
        "nombre": "Lenny",
        "url": "https://elbachira.github.io/Lenny/",
        "imagen": "https://files.catbox.moe/5tv1t4.png", 
        "genero": "masculino"
    },
    {
        "nombre": "Léonel",
        "url": "https://elbachira.github.io/Leonel/",
        "imagen": "https://files.catbox.moe/rnmoa2.png", 
        "genero": "masculino"
    },
    {
        "nombre": "Lysandro",
        "url": "https://elbachira.github.io/Lysandro/",
        "imagen": "https://files.catbox.moe/n1rdlh.jpg", 
        "genero": "masculino"
    },
    {
        "nombre": "Megamo",
        "url": "https://elbachira.github.io/Megamo-/",
        "imagen": "https://files.catbox.moe/lfq6cx.jpg",
        "genero": "masculino"
    },
    {
        "nombre": "Niklas",
        "url": "https://elbachira.github.io/Niklas/",
        "imagen": "https://files.catbox.moe/bo6f2v.jpg", 
        "genero": "masculino"
    },
    {
        "nombre": "Noctas",
        "url": "https://elbachira.github.io/Noctas/",
        "imagen": "https://files.catbox.moe/t2sx83.png",
        "genero": "masculino"
    },
    {
        "nombre": "Okaru",
        "url": "https://elbachira.github.io/Okaru/",
        "imagen": "https://files.catbox.moe/zcw9ow.webp", 
        "genero": "masculino"
    },
    {
        "nombre": "Osorō",
        "url": "https://elbachira.github.io/Osoro/",
        "imagen": "https://files.catbox.moe/plqy7z.png", 
        "genero": "masculino"
    },
    {
        "nombre": "Pyraen",
        "url": "https://elbachira.github.io/Pyraen/",
        "imagen": "https://files.catbox.moe/2k8ne8.jpg", 
        "genero": "masculino"
    },
    {
        "nombre": "Rhykar",
        "url": "https://elbachira.github.io/Rhykar/",
        "imagen": "https://i.postimg.cc/v8J5CXp0/stellan.png", 
        "genero": "masculino"
    },
    {
        "nombre": "Shayen",
        "url": "https://elbachira.github.io/Shayen/",
        "imagen": "https://files.catbox.moe/u02ff8.png", 
        "genero": "masculino"
    },
    {
        "nombre": "Silas",
        "url": "https://elbachira.github.io/Silas/",
        "imagen": "https://files.catbox.moe/iwhzh0.png", 
        "genero": "masculino"
    },
    {
        "nombre": "Tae-Ha",
        "url": "https://elbachira.github.io/Vianey/",
        "imagen": "https://files.catbox.moe/96hwnw.png", 
        "genero": "masculino"
    },
    {
        "nombre": "Timaeus",
        "url": "https://elbachira.github.io/Timaeus/",
        "imagen": "https://files.catbox.moe/w6kkf2.jpg", 
        "genero": "masculino"
    },
    {
        "nombre": "Vianey",
        "url": "https://elbachira.github.io/Tae-Ha/",
        "imagen": "https://files.catbox.moe/v7ne48.jpg", 
        "genero": "masculino"
    },
    {
        "nombre": "Winsley",
        "url": "https://elbachira.github.io/Winsley/",
        "imagen": "https://files.catbox.moe/3t04d0.jpg", 
        "genero": "masculino"
    },

    // =================================================================
    // --- BOTS FEMENINOS (Edita estos datos) ---
    // =================================================================
    {
        "nombre": "Próximamente",
        "url": "https://elbachira.github.io/Alya/",
        "imagen": "https://files.catbox.moe/ejemplo1.jpg", 
        "genero": "femenino"
    },
            {
        "nombre": "Altheris",
        "url": "https://elbachira.github.io/Altheris/",
        "imagen": "https://files.catbox.moe/35vw3y.png", 
        "genero": "femenino"
    },
    {
        "nombre": "Amia",
        "url": "https://elbachira.github.io/Amia/",
        "imagen": "https://files.catbox.moe/o3is1n.jpg", 
        "genero": "femenino"
    },
    {
        "nombre": "Do-hwa",
        "url": "https://elbachira.github.io/Dohwa/",
        "imagen": "https://files.catbox.moe/otvhwu.jpg", 
        "genero": "femenino"
    },
    {
        "nombre": "Ismene",
        "url": "https://elbachira.github.io/Ismene/",
        "imagen": "https://files.catbox.moe/933r1r.png", 
        "genero": "femenino"
    },
    {
        "nombre": "Jessamell",
        "url": "https://elbachira.github.io/Jessamell/",
        "imagen": "https://files.catbox.moe/e0s68b.jpg", 
        "genero": "femenino"
    },
    {
        "nombre": "Oka",
        "url": "https://elbachira.github.io/Oka/",
        "imagen": "https://files.catbox.moe/n8r4r3.webp", 
        "genero": "femenino"
    },
    {
        "nombre": "Pyran",
        "url": "https://elbachira.github.io/Pyran/",
        "imagen": "https://files.catbox.moe/9kgcs6.jpg", 
        "genero": "femenino"
    },
    {
        "nombre": "Valentina",
        "url": "https://elbachira.github.io/Valentina/",
        "imagen": "https://files.catbox.moe/mreenl.jpg", 
        "genero": "femenino"
    }
    {
        "nombre": "Wellsy",
        "url": "https://elbachira.github.io/Wellsy/",
        "imagen": "https://files.catbox.moe/tdu4ul.png", 
        "genero": "femenino"
}
];
