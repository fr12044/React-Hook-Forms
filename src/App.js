import './App.css';
import { useForm } from 'react-hook-form';

function App() {
  const { register, handleSubmit, formState: { errors } } = useForm()

  const onSubmit = (data) => {
    console.log(data)
  }

  return (
    <div className='App'>
      <form className="form" onSubmit={handleSubmit(onSubmit)}>
        <h1 className="title">Users Form</h1>

        <div className="inputs">
          <div>
            <input className="input" placeholder="Enter your name..." {...register("name", {required: "Name is required", minLength: 1})}/>
            {errors.name && <p className='error'>{errors.name.message}</p>}
          </div>

          <div>
            <input className="input" placeholder="Enter your email..." {...register("email", {required: "Email is required", minLength: 1})}/>
            {errors.email && <p className='error'>{errors.email.message}</p>}
          </div>

          <div>
            <input className="input" placeholder="Enter your password..." {...register("password", {required: "Password is required", minLength: 6})}/>
            {errors.password && <p className='error'>{errors.password.message}</p>}
          </div>
        </div>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;