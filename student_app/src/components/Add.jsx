import { TextField, Box, Button } from '@mui/material'
import { useState, useEffect } from 'react'
import axios from 'axios'
import { useLocation, useNavigate } from 'react-router-dom'

const Add = () => {

  const [form, setForm] = useState({
    Name: '',
    Age: '',
    Department: '',
    Mark: ''
  })

  const location = useLocation()
  const navigate = useNavigate()

  // Auto-fill when updating
  useEffect(() => {
    if (location.state?.student) {
      setForm(location.state.student)
    }
  }, [location.state])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const funadd = () => {

    if (location.state?.student) {
      // UPDATE
      axios.put("http://localhost:3004/update/" + form._id, form)
        .then((res) => {
          alert(res.data)
          navigate('/view')
        })
        .catch((err) => {
          alert('Error: ' + err.message)
        })

    } else {
      // ADD
      axios.post("http://localhost:3004/add", form)
        .then((res) => {
          alert(res.data)
          navigate('/view')
        })
        .catch((err) => {
          alert('Error: ' + err.message)
        })
    }
  }

  return (
    <Box
      sx={{
        width: 400,
        margin: '50px auto',
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
      }}
    >
      <h2 style={{ textAlign: 'center' }}>
        {location.state?.student ? "Update Student" : "Add Student"}
      </h2>

      <TextField
        label="Full Name"
        name="Name"
        value={form.Name}
        onChange={handleChange}
        fullWidth
      />

      <TextField
        label="Age"
        name="Age"
        type="number"
        value={form.Age}
        onChange={handleChange}
        fullWidth
      />

      <TextField
        label="Department"
        name="Department"
        value={form.Department}
        onChange={handleChange}
        fullWidth
      />

      <TextField
        label="Mark"
        name="Mark"
        type="number"
        value={form.Mark}
        onChange={handleChange}
        fullWidth
      />

      <Button variant="contained" color="success" onClick={funadd}>
        {location.state?.student ? "Update" : "Submit"}
      </Button>

    </Box>
  )
}

export default Add
