import { useEffect, useState, useRef } from 'react'
import './style.css'
import api from '../../services/api'

function Home() {
  const [users, setUsers] = useState([])

  const inputName = useRef()
  const inputEmail = useRef()
  const inputAge = useRef()

  async function getUsers() {
    const userFromApi = await api.get('/usuario')
    setUsers(userFromApi.data)
  }

  async function createUsers() {
  try {
    await api.post('/usuario', {
      name: inputName.current.value,
      email: inputEmail.current.value,
      age: inputAge.current.value
    })
    getUsers()
    inputName.current.value = ''
    inputEmail.current.value = ''
    inputAge.current.value = ''
  } catch (error) {
    console.error(error)
    alert('Erro ao criar usuário')
  }
}

async function deleteUsers(id) {
  try {
    await api.delete(`/usuario/${id}`)
    setUsers(users.filter(u => u.id !== id))
  } catch (error) {
    console.error(error)
    alert('Erro ao deletar usuário')
  }
}



  useEffect(() => {
    getUsers()
  }, [])

  return (

    <div className='container'>
      <form>
        <h1>Cadastro de Usuário</h1>
        <input placeholder='Name' type='text' ref={inputName} />
        <input placeholder='Email' type='email' ref={inputEmail} />
        <input placeholder='Age' type='Number' ref={inputAge} />
        <button type='button' onClick={createUsers}>Cadastrar</button>
      </form>

      {users.map((user) => (
        <div className='card' key={user.id}>
          <div>
            <p><span>Name: {user.name}</span></p>
            <p><span>Emails: {user.email}</span></p>
            <p><span>Age: {user.age}</span></p>
          </div>
          <button onClick={() => deleteUsers(user.id)}>X</button>
        </div>
      ))}

    </div>

  )
}

export default Home
