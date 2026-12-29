const ImageKit =require ('@imagekit/nodejs');
require('dotenv').config()

const imgKit = new ImageKit({
  privateKey: process.env.ImageKit_Key, // This is the default and can be omitted
});


async function uploadFile(buffer) {

    const result = await imgKit.files.upload({
    file: buffer.toString("base64"),
    fileName: 'file-name.jpg',
    });

    return result;
}
module.exports=uploadFile;
