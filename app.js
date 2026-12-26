const myURl = "https://qncfvhbkdxzamfgvhioo.supabase.co"
const myKey = "sb_publishable_tyYqZMKMeZNNrNHX9p_-kg_FiJ-cs2q"
const { createClient } = supabase
const client = createClient(myURl, myKey)

const userName = document.getElementById('user_name')
const userEmail = document.getElementById('user_email')
const userPhone = document.getElementById('user_number')
const btn = document.getElementById("btn")

if (btn) {
  btn.addEventListener("click", async (event) => {
    event.preventDefault()

    if (!userName.value || !userEmail.value || !userPhone.value) {
      alert("plz fill all feild")
      return
    }

    const { error } = await client
      .from('registration_form')
      .insert([{
        users_name: userName.value,
        email_address: userEmail.value,
        phone_number: userPhone.value,
      }])

    if (error) {
      console.log(error)
      return
    }

    userName.value = ""
    userEmail.value = ""
    userPhone.value = ""
  })
}

if (window.location.pathname.endsWith("students.html")) {
  const getStudents = async () => {
    const { data, error } = await client
      .from('registration_form')
      .select("*")

    if (error) {
      console.log(error)
      return
    }

    console.log(data)
    const list = document.getElementById("students-list")
list.innerHTML = ""

data.forEach((student) => {
  const card = document.createElement("div")

  const info = document.createElement("p")
  info.textContent = `${student.users_name} | ${student.email_address} | ${student.phone_number}`

  card.appendChild(info)
  const delBtn = document.createElement("button")
delBtn.textContent = "Delete"

delBtn.addEventListener("click", async () => {
  const { error } = await client
    .from("registration_form")
    .delete()
    .eq("id", student.id)

  if (error) {
    console.log(error)
    return
  }

  card.remove()
})

card.appendChild(delBtn)
const editBtn = document.createElement("button")
editBtn.textContent = "Edit"

editBtn.addEventListener("click", async () => {
  const newName = prompt("New name:", student.users_name)
  const newEmail = prompt("New email:", student.email_address)
  const newPhone = prompt("New phone:", student.phone_number)

  if (!newName || !newEmail || !newPhone) return

  const { error } = await client
    .from("registration_form")
    .update({
      users_name: newName,
      email_address: newEmail,
      phone_number: newPhone,
    })
    .eq("id", student.id)

  if (error) {
    console.log(error)
    return
  }

  student.users_name = newName
  student.email_address = newEmail
  student.phone_number = newPhone
  info.textContent = `${newName} | ${newEmail} | ${newPhone}`
})

card.appendChild(editBtn)
  list.appendChild(card)
})
  }

  getStudents()
}