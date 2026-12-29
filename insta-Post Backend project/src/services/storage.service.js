const {imageKit} =require("@imagekit/nodejs")
const imagekit =new imageKit({
    privateKey:process.env.Imagekit_Key

})

async function uploadFile(buffer) {
    console.log(buffer)
    const result=await imageKit.file.upload({
        file:buffer.toString('base64'),
        fileName:"Image.jpg"
    })
    
}
