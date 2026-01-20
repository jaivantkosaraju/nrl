//Map, filter,forEach, pop, push, reduce, sort, flat, flatMap, shift, unshift
//1.map
// let num=[1,2,3,4,5];
// const number=(item)=>Math.pow(item,2);
// function cubes(items){
//     return Math.pow(items,3);
// }
// const cube=num.map(cubes);
// const squares=num.map(number);
// console.log(squares);
// console.log(cube);
//2.filter
// let num=[1,2,3,4,5];
// const gr=num.filter(greaterthan3);
// function greaterthan3(item){
//         return item>3;
// }
// console.log(gr);
//3.forEach
// let num=[1,2,3,4,5];
// function display(item){
//     console.log(item);
// }
// function double(element,index,array){
//     array[index]=element*2;
// }

// num.forEach(double);
// num.forEach(display);
//4.pop
// let players=[1,2,3,4,5];
// const poppedplayer=players.pop();
// console.log(poppedplayer);
// console.log(players);
//5.push
// let num=[1,2,3,4,5];
// num.push(6);
// console.log(num);
//6.reduce
// let num=[1,2,3,4,5,6,7,8,9];
// function sum(accumulator,element){
//     return accumulator+element;
// }
// const value=num.reduce(sum);
// console.log(value);
// function maxelement(accumulator,element){
//     return Math.max(accumulator,element);
// }
// const val=num.reduce(maxelement);
// console.log(val);
//7.sort
// let num=[1,2,3,4,5,6,7,10];
// num.sort();
// console.log(num);
// num.sort((a,b)=> a-b);
// console.log(num);
//8.flat
// const array=[1,[2,[3,[4,[5]]]]];
// const y=array.flat(Infinity);
// console.log(y);
//9.flatMap
// const pairs=[
//     [2,4],
//     [3,5],
//     [5,6]
// ];
// const result=pairs.flatMap(fun);
// function fun(element){
//     return [element[0]+element[1]];
// }
// console.log(result);
//10.shift
// let numbers=[1,2,3,4,5];
// const y=numbers.shift();
// console.log(numbers);
// console.log(y);
//11.unshift
// let numbers=[1,2,3,4,5];
// numbers.unshift(0);
// console.log(numbers);
// numbers.unshift(-1);
// console.log(numbers);
// let num=[1,2,3,4,6,5];
// const h=num.map(func);
// function func(item){
//     return item*2;
// }
// console.log(h);
// function fun(item){
//     console.log(item*2);
// }
// num.forEach(fun);
// function fil(item){
//     return item>3;
// }
// const l=num.filter(fil);
// console.log(l);
// const g=num.pop();
// console.log(g);
// num.push(6);
// console.log(num);
// function su(accumulator,element){
//     return accumulator+element;
// }
// const f=num.reduce(su);
// // console.log(f);
// num.sort((a,b)=>a-b);
// console.log(num);
// const a=num.shift();
// console.log(num);
