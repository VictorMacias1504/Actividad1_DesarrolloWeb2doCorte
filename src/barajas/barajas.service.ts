import { Injectable } from '@nestjs/common';
import { barajasmagia } from './barajas.model';
import { Tipo } from './barajas.model';

@Injectable()
export class BarajasService {
    barajas: barajasmagia[] = [{
        id: 1,
        nombre: 'Soldado del invierno',
        tipo: Tipo.aire,
        nive_poder: 1800,
        ciudadOrige: 'Aracataca',
        img: 'https://www.hobbyconsolas.com/noticias/soldado-invierno-hot-toys-66822'
    },
    {
        id: 2,
        nombre: 'el maxigordo',
        tipo: Tipo.fuego,
        nive_poder: 2500,
        ciudadOrige: 'Aguas blancas',
        img: 'https://www.google.com/imgres?q=maxigordo&imgurl=https%3A%2F%2Fd2nagnwby8accc.cloudfront.net%2Fcompanies%2Flogos%2Ff10c4491-8f80-4dca-b7aa-7564a1f18ce0.png&imgrefurl=https%3A%2F%2Fmaxgordos.ola.click%2F&docid=J1jPDWWFk94fDM&tbnid=yxBqaXkWnqtHxM&vet=12ahUKEwiJiJSw6LaQAxUwjLAFHQROGR4QM3oECBIQAA..i&w=475&h=475&hcb=2&ved=2ahUKEwiJiJSw6LaQAxUwjLAFHQROGR4QM3oECBIQAA'
    },
    {
        id: 3,
        nombre: 'el sebastucho',
        tipo: Tipo.tierra,
        nive_poder: 2000,
        ciudadOrige: 'El copey',
        img: 'https://www.google.com/imgres?q=el%20sebastucho&imgurl=https%3A%2F%2Flookaside.fbsbx.com%2Flookaside%2Fcrawler%2Fmedia%2F%3Fmedia_id%3D100044625990359&imgrefurl=https%3A%2F%2Fwww.facebook.com%2Fsebastucho29%2F&docid=qLvXKuErFM2LdM&tbnid=f8ssAoHyl7tEgM&vet=12ahUKEwiJnNXv6LaQAxUCRTABHTyOAtwQM3oECBIQAA..i&w=960&h=959&hcb=2&ved=2ahUKEwiJnNXv6LaQAxUCRTABHTyOAtwQM3oECBIQAA'
    },
    {
        id: 4,
        nombre: 'el fercho',
        tipo: Tipo.agua,
        nive_poder: 2800,
        ciudadOrige: 'Medi luna',
        img: 'https://www.google.com/imgres?q=el%20fexxo&imgurl=https%3A%2F%2Flookaside.fbsbx.com%2Flookaside%2Fcrawler%2Fmedia%2F%3Fmedia_id%3D100063590925900&imgrefurl=https%3A%2F%2Fwww.facebook.com%2Felferxxoo%2F%3Flocale%3Des_LA&docid=QG8aGeQ_hIs7wM&tbnid=JveQsm-o4bk5VM&vet=12ahUKEwiD3NuG6baQAxUnTTABHdbiNjIQM3oECBMQAA..i&w=2048&h=2048&hcb=2&ved=2ahUKEwiD3NuG6baQAxUnTTABHdbiNjIQM3oECBMQAA'
    },
    {
        id: 5,
        nombre: 'Charlie pah',
        tipo: Tipo.aire,
        nive_poder: 3500,
        ciudadOrige: 'La paz',
        img: 'https://www.google.com/imgres?q=el%20charlie%20pah&imgurl=https%3A%2F%2Flookaside.instagram.com%2Fseo%2Fgoogle_widget%2Fcrawler%2F%3Fmedia_id%3D3634136680135663273&imgrefurl=https%3A%2F%2Fwww.instagram.com%2Fp%2FDJvDBQ3t6DD%2F&docid=aeR0S36PNeVXxM&tbnid=VCLBVHgd-IAU6M&vet=12ahUKEwjT7IHr6baQAxXRQzABHX8kIkcQM3oECBwQAA..i&w=1440&h=1800&hcb=2&ved=2ahUKEwjT7IHr6baQAxXRQzABHX8kIkcQM3oECBwQAA'
    },
    {
        id: 6,
        nombre: 'Cabeza guineo',
        tipo: Tipo.tierra,
        nive_poder: 4000,
        ciudadOrige: 'San Juan',
        img: 'https://www.google.com/imgres?q=cabeza%20guineo&imgurl=https%3A%2F%2Flookaside.fbsbx.com%2Flookaside%2Fcrawler%2Fmedia%2F%3Fmedia_id%3D229030827112849&imgrefurl=https%3A%2F%2Fwww.facebook.com%2Fphoto.php%3Ffbid%3D229030827112849%26id%3D121125044570095%26set%3Da.217952224887376&docid=MyaF0QjQYvXd0M&tbnid=-g3piUpXPm5mvM&vet=12ahUKEwjv_JKN6raQAxVBSjABHWMvAXIQM3oECBgQAA..i&w=604&h=423&hcb=2&ved=2ahUKEwjv_JKN6raQAxVBSjABHWMvAXIQM3oECBgQAA'
    }
];

getbarajas(): barajasmagia[] {
    return this.barajas;
}
getcartasByTipo(tipo: Tipo): barajasmagia[ ] {
    const barajasfiltrada = this.barajas.filter((barajas) => barajas.tipo === tipo);
    
    return barajasfiltrada;
}

}