import {userModel} from "../models/Userschema.js"
export const getHome = (req, res) => {
res.send ("Hello Lanre")
}


export const getAbout = (req, res) => {
res.send ("This is the about page")
}

export const createUser = async (req, res) => {
    const {name, email, password} = req.body

    if(name !== "" && email !== "" && password !== ""){
const newUser = await userModel.create(
    {
            name,
            email,
            password
        })

        res.status(201).json({
            data: newUser,
            message: "User created successfully!"
        })
        export const loginUser = async(req, res) => {
                try{
                    const {email, password} = req.body
                    if(email !== "" && password !== "") {
                        const userExists = await userModel.findOne({email})

                        if(!userExists) return res.status(400).json({message: "User does not exist!"})

                        const comparePassword = await bcrypt.compare(password, userExists.password, )

                        if(comparePassword) {
                            return res.status(200).json({
                                message: "Login successful!",
                                data: userExists
                            })

                            const token = await generateToken(userExists._id)

                            res.cookie('genToken', token, {
                                httpOnly: true,
                                secure: process.env.NODE_ENV === 'production',
                                sameSite: 'strict',
                                maxAge: 1000 * 60 * 60 * 24 * 7
                            })
                        }else{
                            return res.status(400).json({message: "Invalid credentials!"})
                        }
                    }else{
                        return res.status(400).json({message: "All fields are required!"})
                    }


                }catch(err){
                if(err instanceof Error) console.error(err.message)
                }
        }
    }else{
        res.status(400).json({
            message: "Please fill all the fields"
        })
    }
}
