function GridDesign({ sendFormGrid }) {
  return (
    <>
      <table>
        <th>First Name</th>
        <th>Last Name</th>
        <th>Phone</th>
        <th>Email</th>
        <tbody>
          {sendFormGrid.map((item, index) => (
            <>
            <tr>
              <td>{item.userFirstName}</td>
              <td>{item.userLastName}</td>
              <td>{item.userPhone}</td>
              <td>{item.userEmail}</td>
              </tr>
            </>
          ))}
        </tbody>
      </table>
    </>
  );
}
export default GridDesign;
