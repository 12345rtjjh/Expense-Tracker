import axios from 'axios'

export default function ContextMenu({ menuPosition, setMenuPosition,getAllExpenses, rowId,setExpense}) {
  if (!menuPosition.left) return

  return (
    <div className="context-menu" style={menuPosition}>
      <div
        onClick={async() => {
          const res=await axios.get(`http://localhost:8000/User/getOne/${rowId}`)
          console.log(res.data.restosend)
          setExpense(res.data.restosend)
          getAllExpenses()

          setMenuPosition({})
        }}>
        Edit</div>
      <div

      onClick={async()=>{
        const res=await axios.delete(`http://localhost:8000/User/delete-data/${rowId}`)
        alert(res.data.message)
        getAllExpenses();
        setMenuPosition({})
      }}
       
      >
        Delete</div>
    </div>
  )
}
