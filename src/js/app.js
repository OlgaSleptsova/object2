// TODO: write your code here
/*import sum from './basic';

console.log('worked');

console.log(sum([1, 2]));*/
export default function arrayMyScills(character1){
const{special}=character1
const resultall =[]
for(let i of special){
  if('description' in i){
    const result1 =[]
    for(let s in i){
        const result ={}
        result[s]=i[s]
        result1.push(result)}
    resultall.push(result1) 
      }
    else{
      const result2 =[]
    for(let s in i){
        const result ={}
        result[s]=i[s]
        result2.push(result)}
        const result ={}
        result['description']='Описание недоступно'
        result2.push(result)
        resultall.push(result2)}
      }
    return resultall}
     