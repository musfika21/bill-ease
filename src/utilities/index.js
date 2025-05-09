export const getPays = () =>{
    const pays = localStorage.getItem('my-pays')
    if(pays) return JSON.parse(pays);
    return [];
}

export const addPays = () =>{
    const paidItems = getPays();

    localStorage.setItem('my-pays', JSON.stringify(paidItems))
}