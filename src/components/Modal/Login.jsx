import React from 'react'
import {Modal} from 'flowbite-react'

const Login = ({toggleModal,status}) => {
  return (
    <div>
      <Modal onClick={toggleModal} show={status}>
        <div>
            <p>Sample Modal</p>
        </div>
      </Modal>
    </div>
  )
}

export default Login
