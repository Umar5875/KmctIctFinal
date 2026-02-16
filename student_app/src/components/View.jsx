import { useState, useEffect } from 'react'
import axios from 'axios'
import {
  TableContainer,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button
} from '@mui/material'
import { useNavigate } from 'react-router-dom'

const View = () => {

  const [user, setUser] = useState([])
  const navigate = useNavigate()

  const fetchData = () => {
    axios.get("http://localhost:3004/view")
      .then((res) => {
        setUser(res.data)
      })
  }

  useEffect(() => {
    fetchData()
  }, [])

  const funDelete = (id) => {
    axios.delete("http://localhost:3004/remove/" + id)
      .then((res) => {
        alert(res.data)
        fetchData()   // refresh table after delete
      })
  }

  const funUpdate = (student) => {
    navigate('/add', { state: { student } })
  }

  return (
    <div style={{ padding: "40px" }}>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><b>Name</b></TableCell>
              <TableCell><b>Age</b></TableCell>
              <TableCell><b>Department</b></TableCell>
              <TableCell><b>Mark</b></TableCell>
              <TableCell><b>Delete</b></TableCell>
              <TableCell><b>Update</b></TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {user.map((u) => (
              <TableRow key={u._id}>
                <TableCell>{u.Name}</TableCell>
                <TableCell>{u.Age}</TableCell>
                <TableCell>{u.Department}</TableCell>
                <TableCell>{u.Mark}</TableCell>

                <TableCell>
                  <Button
                    variant="outlined"
                    color="error"
                    onClick={() => funDelete(u._id)}
                  >
                    Delete
                  </Button>
                </TableCell>

                <TableCell>
                  <Button
                    variant="outlined"
                    color="primary"
                    onClick={() => funUpdate(u)}
                  >
                    Update
                  </Button>
                </TableCell>

              </TableRow>
            ))}
          </TableBody>

        </Table>
      </TableContainer>
    </div>
  )
}

export default View
