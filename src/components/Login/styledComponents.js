import styled from 'styled-components'

export const LoginContainer = styled.div`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
`

export const FormContainer = styled.form`
  display: flex;
  flex-direction: column;
  width: 350px;
`

export const Input = styled.input`
  margin-bottom: 12px;
  padding: 8px;
`

export const Button = styled.button`
  padding: 8px;
  cursor: pointer;
`

export const ErrorMsg = styled.p`
  color: red;
`
