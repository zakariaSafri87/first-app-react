import { Outlet } from 'react-router-dom'

function TestCp() {
  return (
    <div>
        <h1>Test Page</h1>

        <p>Outlet is used here to render nested routes.</p>
        <div className="outlet-container">
            <Outlet />
        </div>
    </div>
  )
}

export default TestCp;