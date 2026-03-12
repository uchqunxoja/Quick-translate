let from_lang = document.querySelector('.from_lang');
let to_lang = document.querySelector('.to_lang');
let input = document.querySelector('input');
let btn_change = document.querySelector('.btn_change');
let result = document.querySelector('.result');

const TranslateText = () => {
    
    if (!input.value.trim()) {
        result.textContent = "Iltimos, matn kiriting...";
        return;
    }

    result.textContent = "Tarjima qilinmoqda...";

    const url = 'https://google-translate113.p.rapidapi.com/api/v1/translator/text';
    const options = {
        method: 'POST',
        headers: {
          
            'x-rapidapi-key': '6f4679d4b7msh2d2f0bc2295fd82p160e94jsnaafaaf88313f',
            'x-rapidapi-host': 'google-translate113.p.rapidapi.com',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            from: from_lang.value,
            to: to_lang.value,
            text: input.value
        })
    };

    fetch(url, options)
        .then(res => res.json())
        .then(data => {
            console.log(data); 
            
       
            if (data && data.trans) {
                result.textContent = data.trans;
            } else if (data && data.translated_text) {
                result.textContent = data.translated_text;
            } else {
                result.textContent = "Xatolik: Tarjima topilmadi.";
            }
        })
        .catch(err => {
            console.error(err);
            result.textContent = "Internetda xatolik yoki API limit tugagan.";
        });
}


btn_change.addEventListener('click', TranslateText);


input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        TranslateText();
    }
});