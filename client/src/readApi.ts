export async function formsubmit(data:IForm):Promise<{message:string}>{
    const ft = await fetch('http://localhost:3000/api', {
        method:'POST',
        headers:{
            'Content-Type':'application/json'
        },
        body:JSON.stringify(data)
    });
    if(!ft.ok) throw new Error('Problemas con la api');
    const a = await ft.json();
    return a;
}