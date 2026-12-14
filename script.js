function solve(){

    let a = Number(document.getElementById('2degree').value)
    let b = Number(document.getElementById('1degree').value)
    let c = Number(document.getElementById('0degree').value)

    let delta = Math.pow(b,2) - 4*a*c
    let msg = document.querySelector('p#res-msg')

    if(a === 0){
        alert('Error: Please fill in the first input')
    }else{
    if(delta > 0){

        let x1 = ((b*-1) + Math.sqrt(delta)) / (2*a)
        let x2 = ((b*-1) - Math.sqrt(delta)) / (2*a)
        msg.innerHTML = `Your equation resulted in 2 real roots: ${x1} and ${x2}`

    } else if(delta === 0){

        let x = ((b*-1) + Math.sqrt(delta)) / (2*a)
        msg.innerHTML = `Your equation resulted in 1 real root: ${x}`

    } else {
        msg.innerHTML = 'Your equation has no real roots.'
    }
}

    document.getElementById('2degree').value = ""
    document.getElementById('1degree').value = ""
    document.getElementById('0degree').value = ""


}