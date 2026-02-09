// Changed from const to let to allow mutation
let rawData = [
    {id:1, date:"2025-05-23", prov:"Oudomxay", distEn:"Xay District", distLao:"ເມືອງໄຊ", type:"Flash Flood", loc:"20.71709, 102.01429", cause:"Heavy Rainfall", link:"https://www.facebook.com/share/p/16ogheX3Mc/"},
    {id:2, date:"2025-06-12", prov:"Salavan", distEn:"Lao Ngam District", distLao:"ເມືອງເລົ່າງາມ", type:"River Flood", loc:"15.51537, 106.25307", cause:"Tropical Storm Wutip", link:"https://www.facebook.com/share/p/1S9CX49SNM/"},
    {id:3, date:"2025-06-13", prov:"Salavan", distEn:"Saravane District", distLao:"ເມືອງສາລະວັນ", type:"River Flood", loc:"15.72019, 106.42576", cause:"Tropical Storm Wutip", link:"https://www.facebook.com/share/p/1Ao4QXLFox/"},
    {id:4, date:"2025-06-14", prov:"Savannakhet", distEn:"Xonaboury District", distLao:"ເມືອງຊົນນະບູລີ", type:"River Flood", loc:"16.30057, 105.33786", cause:"Tropical Storm Wutip", link:"https://www.facebook.com/share/v/15yGFZPK65/"},
    {id:5, date:"2025-06-16", prov:"Phongsaly", distEn:"Yot Ou District", distLao:"ເມືອງຍອດອູ", type:"River Flood", loc:"22.1258, 101.79512", cause:"Heavy Rainfall", link:"https://www.facebook.com/share/p/1AhMycFxH9/"},
    {id:6, date:"2025-06-16", prov:"Savannakhet", distEn:"Songkhone District", distLao:"ເມືອງສອງຄອນ", type:"River Flood", loc:"16.10859, 105.28374", cause:"Heavy Rainfall", link:"https://www.facebook.com/share/p/19JaBnPKXQ/"},
    {id:7, date:"2025-06-27", prov:"Vientiane", distEn:"Meun District", distLao:"ເມືອງໝື່ນ", type:"Flash Flood", loc:"18.28547, 101.95643", cause:"Heavy Rainfall", link:"https://www.facebook.com/share/v/1CpHzJ8rNG/"},
    {id:8, date:"2025-06-27", prov:"Vientiane", distEn:"Mad District", distLao:"ເມືອງແມດ", type:"Flash Flood", loc:"18.83853, 101.94138", cause:"Heavy Rainfall", link:"https://www.facebook.com/share/v/19QTL21Dh4/"},
    {id:9, date:"2025-07-02", prov:"Vientiane", distEn:"Kasy District", distLao:"ເມືອງກາສີ", type:"Flash Flood", loc:"19.22988, 102.25344", cause:"Heavy Rainfall", link:"https://www.facebook.com/share/v/1KzXZPVPuB/"},
    {id:10, date:"2025-07-02", prov:"Houaphanh", distEn:"Xiengkho District", distLao:"ເມືອງຊຽງຄໍ້", type:"Flash Flood", loc:"20.78117, 104.31158", cause:"Heavy Rainfall", link:"https://www.facebook.com/share/v/1amhw7CDu8/"},
    {id:11, date:"2025-07-08", prov:"Luang Prabang", distEn:"Chomphet District", distLao:"ເມືອງຈອມເພັດ", type:"Flash Flood", loc:"20.06938, 102.1859", cause:"Heavy Rainfall", link:"https://www.facebook.com/share/p/16uywFaLPx/"},
    {id:12, date:"2025-07-11", prov:"Khammouane", distEn:"Xaibouathong District", distLao:"ເມືອງໄຊບົວທອງ", type:"River Flood", loc:"17.1643, 105.5518", cause:"Heavy Rainfall", link:"https://www.facebook.com/reel/4091871431096435"},
    {id:13, date:"2025-07-16", prov:"Sainyabuli", distEn:"Khop District", distLao:"ເມືອງຄອບ", type:"Flash Flood", loc:"19.67489, 100.51726", cause:"Heavy Rainfall", link:"https://www.facebook.com/share/v/16vUNkpSZ1/"},
    {id:14, date:"2025-07-16", prov:"Sainyabuli", distEn:"Xienghone District", distLao:"ເມືອງຊຽງຮ່ອນ", type:"Flash Flood", loc:"19.67992, 100.8314", cause:"Heavy Rainfall", link:"https://www.facebook.com/share/v/15dmNbpXaG/"},
    {id:15, date:"2025-07-22", prov:"Xiangkhouang", distEn:"Pek District", distLao:"ເມືອງແປກ", type:"River Flood", loc:"19.60379, 103.44177", cause:"Typhoon Wipha", link:"https://www.facebook.com/share/p/1GB6qgoRes/"},
    {id:16, date:"2025-07-23", prov:"Luang Prabang", distEn:"Luang Prabang District", distLao:"ເມືອງຫຼວງພະບາງ", type:"River Flood", loc:"19.8907, 102.13837", cause:"Typhoon Wipha", link:"https://www.facebook.com/share/p/1J4VxKKGRZ/"},
    {id:17, date:"2025-07-23", prov:"Vientiane", distEn:"Vangvieng District", distLao:"ເມືອງວັງວຽງ", type:"River Flood", loc:"18.86129, 102.48574", cause:"Typhoon Wipha", link:"https://www.facebook.com/share/v/1CTSuz56YS/"},
    {id:18, date:"2025-07-24", prov:"Houaphanh", distEn:"Koune District", distLao:"ເມືອງກວັນ", type:"River Flood", loc:"20.4135, 104.2166", cause:"Typhoon Wipha", link:"https://www.facebook.com/share/v/1Crj2GmC6U/"},
    {id:19, date:"2025-07-24", prov:"Bolikhamsai", distEn:"Borikhane District", distLao:"ເມືອງບໍລິຄັນ", type:"River Flood", loc:"18.56437, 103.72415", cause:"Typhoon Wipha", link:"https://www.facebook.com/share/v/1AEoGcrB3r/"},
    {id:20, date:"2025-07-23", prov:"Sainyabuli", distEn:"Hongsa District", distLao:"ເມືອງຫົງສາ", type:"Flash Flood", loc:"19.67797, 101.43391", cause:"Typhoon Wipha", link:"https://www.facebook.com/share/p/19DBeC1u5y/"},
    {id:21, date:"2025-07-23", prov:"Xaisomboun", distEn:"Thathom District", distLao:"ເມືອງທ່າໂທມ", type:"Flash Flood", loc:"18.98615, 103.6066", cause:"Typhoon Wipha", link:"https://www.facebook.com/share/p/14FHrepDA22/"},
    {id:22, date:"2025-07-24", prov:"Vientiane Prefecture", distEn:"Sikhottabong District", distLao:"ເມືອງສີໂຄດຕະບອງ", type:"River Flood", loc:"17.96291, 102.60233", cause:"Typhoon Wipha", link:"https://www.facebook.com/share/1ATyeY4if7/"},
    {id:23, date:"2025-07-24", prov:"Vientiane Prefecture", distEn:"Hadxayfong District", distLao:"ເມືອງຫາດຊາຍຟອງ", type:"River Flood", loc:"17.83329, 102.63902", cause:"Typhoon Wipha", link:"https://www.facebook.com/share/p/16xnpztHyE/"},
    {id:24, date:"2025-07-29", prov:"Savannakhet", distEn:"Xayboury District", distLao:"ເມືອງໄຊບູລີ", type:"River Flood", loc:"16.81084, 104.7457", cause:"Heavy Rainfall", link:"https://www.facebook.com/share/p/16ezGbBHB1/"},
    {id:25, date:"2025-07-30", prov:"Khammouane", distEn:"Hineboune District", distLao:"ເມືອງຫີນບູນ", type:"River Flood", loc:"17.65993, 104.6116", cause:"Heavy Rainfall", link:"https://www.facebook.com/share/p/12K2f1xo77C/"},
    {id:26, date:"2025-07-30", prov:"Champasak", distEn:"Pakse District", distLao:"ເມືອງປາກເຊ", type:"River Flood", loc:"15.11568, 105.79429", cause:"Heavy Rainfall", link:"https://www.facebook.com/share/p/14Eunzpshm8/"},
    {id:27, date:"2025-07-31", prov:"Savannakhet", distEn:"Songkhone District", distLao:"ເມືອງສອງຄອນ", type:"River Flood", loc:"16.27193, 105.26615", cause:"Heavy Rainfall", link:"https://www.facebook.com/share/v/1J4ehcSKt9/"},
    {id:28, date:"2025-07-31", prov:"Khammouane", distEn:"Hineboune District", distLao:"ເມືອງຫີນບູນ", type:"River Flood", loc:"17.6617, 104.63488", cause:"Heavy Rainfall", link:"https://www.facebook.com/share/p/1GAU6CD5mq/"},
    {id:29, date:"2025-08-01", prov:"Houaphanh", distEn:"Et District", distLao:"ເມືອງແອດ", type:"River Flood", loc:"20.81567, 104.00288", cause:"Heavy Rainfall, Dam Release", link:"https://www.facebook.com/share/p/19H8GA6w1c/"},
    {id:30, date:"2025-08-30", prov:"Bolikhamsai", distEn:"Khamkeut District", distLao:"ເມືອງຄຳເກີດ", type:"River Flood", loc:"18.30587, 105.0718", cause:"Heavy rainfall", link:"https://www.facebook.com/reel/2020091048530304"},
    {id:31, date:"2025-08-30", prov:"Khammouane", distEn:"Nakai District", distLao:"ມືອງນາກາຍ", type:"River Flood", loc:"17.71689, 105.14878", cause:"Heavy rainfall", link:"https://www.facebook.com/share/p/16KDr5GNP8/"},
    {id:32, date:"2025-08-27", prov:"Xaisomboun", distEn:"Thathom District", distLao:"ເມືອງທ່າໂທມ", type:"Flash Flood", loc:"18.98615, 103.6066", cause:"Typhoon Kajiki", link:"https://www.facebook.com/share/p/1AzfNyHsGM/"},
    {id:33, date:"2025-08-26", prov:"Khammouane", distEn:"Xaibouathong District", distLao:"ເມືອງໄຊບົວທອງ", type:"Flash Flood", loc:"17.19838, 105.54743", cause:"Typhoon Kajiki", link:"https://www.facebook.com/share/p/17KRYNHA2F/"},
    {id:34, date:"2025-09-26", prov:"Savannakhet", distEn:"Champhone District", distLao:"ເມືອງຈຳພອນ", type:"Flood", loc:"16.45236, 105.19534", cause:"Heavy Rainfall", link:"https://www.facebook.com/share/p/1A4smnyhDA/"},
    {id:35, date:"2025-09-26", prov:"Champasak", distEn:"Sanasomboun District", distLao:"ເມືອງຊະນະສົມບູນ", type:"Flood", loc:"15.27111, 105.6717", cause:"Heavy Rainfall", link:"https://www.facebook.com/share/r/1DcZr2mNhZ/"},
    {id:36, date:"2025-09-26", prov:"Attapeu", distEn:"Phouvong District", distLao:"ເມືອງພູວົງ", type:"Flood", loc:"14.64143, 106.71613", cause:"Heavy Rainfall", link:"https://www.facebook.com/share/r/1E6uDRHAgn/"},
    {id:37, date:"2025-09-26", prov:"Luang Prabang", distEn:"Luang Prabang District", distLao:"ເມືອງຫຼວງພະບາງ", type:"Flash Flood", loc:"19.82436, 102.05037", cause:"Heavy Rainfall", link:"https://www.facebook.com/share/v/1B2Aiq1Tb2/"},
    {id:38, date:"2025-09-29", prov:"Houaphanh", distEn:"Viengxay District", distLao:"ເມືອງວຽງໄຊ", type:"Flash Flood", loc:"20.28106, 104.54031", cause:"Heavy Rainfall", link:"https://www.facebook.com/share/v/1ASoKdHV5i/"},
    {id:39, date:"2025-09-29", prov:"Houaphanh", distEn:"Samtay District", distLao:"ເມືອງຊຳໃຕ້", type:"Flood", loc:"19.88295, 104.761", cause:"Heavy Rainfall", link:"https://www.facebook.com/share/r/1AMavZgFcR/"},
    {id:40, date:"2025-09-29", prov:"Savannakhet", distEn:"Viraboury District", distLao:"ເມືອງວິລະບູລີ", type:"Flood", loc:"16.95998, 105.99802", cause:"Heavy Rainfall", link:"https://www.facebook.com/share/v/1Css2TuEx3/"},
    {id:41, date:"2025-09-30", prov:"Bolikhamsai", distEn:"Borikhane District", distLao:"ເມືອງບໍລິຄັນ", type:"Flood", loc:"18.65567, 103.61409", cause:"Heavy Rainfall, Dam Release", link:"https://www.facebook.com/share/p/1B58KU7esk/"},
    {id:42, date:"2025-10-01", prov:"Vientiane", distEn:"Phonhong District", distLao:"ເມືອງໂພນໂຮງ", type:"Flood", loc:"18.3692, 102.33987", cause:"Heavy Rainfall", link:"https://www.facebook.com/share/p/176K9ndmvP/"},
    {id:43, date:"2025-10-02", prov:"Vientiane", distEn:"Feuang District", distLao:"ເມືອງເຟືອງ", type:"Flood", loc:"18.74826, 102.12788", cause:"Heavy Rainfall", link:"https://www.facebook.com/share/p/19wu7ThWVa/"},
    {id:44, date:"2025-10-04", prov:"Vientiane Prefecture", distEn:"Xaythany District", distLao:"ເມືອງໄຊທານີ", type:"Flood", loc:"18.13222, 102.61854", cause:"Heavy Rainfall", link:"https://www.facebook.com/share/p/14SQKk6TihD/"},
    {id:45, date:"2025-10-09", prov:"Sainyabuli", distEn:"Hongsa District", distLao:"ເມືອງຫົງສາ", type:"Flash Flood", loc:"19.71783, 101.3712", cause:"Heavy Rainfall", link:"https://www.facebook.com/share/p/14PGxd34DPY/"},
    {id:46, date:"2025-10-29", prov:"Attapeu", distEn:"Sanamxay District", distLao:"ເມືອງສະໜາມໄຊ", type:"Flood", loc:"14.68444, 106.59211", cause:"Heavy Rainfall, Dam Release", link:"https://www.facebook.com/share/p/1Fisp9aUcn/"}
];

export function getRawData() {
    return rawData;
}

export function addEvents(newEvents) {
    if(!Array.isArray(newEvents)) {
        newEvents = [newEvents];
    }
    // Add IDs if missing
    let lastId = rawData.length > 0 ? Math.max(...rawData.map(d => d.id || 0)) : 0;
    
    newEvents.forEach(e => {
        if(!e.id) e.id = ++lastId;
        rawData.push(e);
    });
}