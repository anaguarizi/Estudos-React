import { useState, useEffect } from 'react';
import styles from './App.module.css'
import React from 'react';

// function Contador({ numero, ...props }) {
//   return (
//     <>
//       <span>{numero}</span>
//       <br />
//       <button {...props}>Somar</button>
//       <br />
//     </>
//   )
// }

// function Contador2({ numero, ...props }) {
//   return (
//     <>
//       <span>{numero}</span>
//       <br />
//       <button {...props}>Somar</button>
//     </>
//   )
// }

// function Contador3({numero, ...props}){
//   useEffect(() => {
//     const myInterval = setInterval(() => {
//       console.log({numero})
//     }, 1000)

//     function evento(){}                   // para conseguir remover um event listener, é preciso declarar o evento como função
//     Element.addEventListener('x', evento) // criamos o event listener assim

//     return() =>{
//       clearInterval(myInterval);               // excluindo o timer
//       Element.removeEventListener('x', evento) // agora podemos remover o event listener
//     }

//   }, [numero]); // aqui posso colocar um array de dependências que controla quando o efeito vai executar

//   // não colocar o numero no array de dependência vai fazer o intervalo ser recriado em todas as re-renderizações
//   // deixar o array vazio faz com que ele seja executado apenas na montagem do componente
//   // colocando o numero no array de dependências vai fazer com que o intervalo seja recriado somente na mudança do props numero 

//   return(
//     <>
//     <span>{numero}</span>
//     <br/>
//     <button {...props}>Teste</button>
//     </>
//   )

// }

function exibirInfo(pessoa) {
  console.log(`O nome da pessoa é ${pessoa.nome} e ele/a tem ${pessoa.idade} anos`)
}

function Lista({ array }) {
  return (
    <div className={styles.lista}>
      <ul className={styles.ul}>
        {array.map((pessoa, index) => (
          <React.Fragment key={index}>
            <li className={styles.linhaLista} onClick={() => exibirInfo(pessoa)}>
              {`Nome: ${pessoa.nome} - Idade: ${pessoa.idade}`}
            </li>
          </React.Fragment>
        ))}
      </ul>
    </div>
  )
}

function Cronometro() {
  let [comecou, setComecou] = useState(false);
  let [tempoDecorrido, setTempoDecorrido] = useState(0);
  let [pausado, setPausado] = useState(false);
  useEffect(() => {
    if (comecou === true) {
      const cronometroId = setInterval(() => {
        setTempoDecorrido(prevTempo => prevTempo + 0.01)
      }, 10);
      return () => {
        clearInterval(cronometroId);
      }
    }
  }), [comecou];

  function handleClick() {
    if (comecou & !pausado) {
      setPausado(pausado = !pausado)
    } else if (!comecou & pausado) {
      setPausado(pausado = !pausado)
      setTempoDecorrido(0);
    }
    setComecou(comecou = !comecou);
  }

  return (
    <>
      <span className={styles.cronometro}>{tempoDecorrido.toFixed(3)}</span>
      <br />
      { !comecou ? 
        ( <button onClick={handleClick} className={styles.botao}>Começar contagem</button> ) 
        : 
        ( <button onClick={handleClick} className={styles.botao}> Pausar contagem</button> )
      }
    </>
  )
}

function App() {
  const minhaLista = [
    { nome: 'Maria', idade: 22 },
    { nome: 'Lucas', idade: 28 },
    { nome: 'Bento', idade: 62 },
    { nome: 'Maisa', idade: 36 }
  ]

  return (
    <>
      <div className={styles.header}>
        <h1 className={styles.title}>Lista</h1>
      </div>
      <Lista array={minhaLista} />
      <div className={styles.containerClock}>
        <Cronometro />
      </div>
    </>
  )

  // utilizar index como key não percebe que o array ainda é o mesmo e também troca o index
  // caso haja troca na ordem dos elementos do array



















  //   const [contador, setContador] = useState(0);
  //   // const [contador2, setContador2] = useState(0);
  //   const [contador3, setContador3] = useState(0);

  //   // useEffect( () => { // ele executa a função somente depois de renderizar todo o código
  //   //   console.log('Contador 2 atualizado');
  //   // }, [contador2]); // condição de executar somente quando a variável do contador 2 for modificada

  //   // useEffect( () => {
  //   //   console.log('Contador 2 atualizado');
  //   // }, []);

  //   return (
  //     <>
  //       <Contador
  //         numero={contador}
  //         onClick={() => { setContador(contador + 1) }} // arrow function pode ser usada para passar parâmetros nesse caso, assim definimos a função inline
  //       />
  //       {/* <Contador2
  //         numero={contador2}
  //         onClick={() => { setContador2(contador2 + 1) }}
  //       /> */}
  //       <Contador3 numero={contador3}
  //       onClick={() => { setContador3(contador3 + 1) }}
  //       />
  //     </>
  //   )
}

export default App;