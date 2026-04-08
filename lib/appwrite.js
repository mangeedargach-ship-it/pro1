import {Client,Acount,Database,ID,Query} from 'appwrite';
const client = new Client();
client.setEndpoint('https://fra.cloud.appwrite.io/v1');
client.setProject('69d60b3b0006e35c289a')
//services
export const account = new Acount(client);
export const database = new Database(client);
export {Query,ID};

export const databaseId = '69d61b9000386b9a820a'
export const collectionsId={
   users :'users',
    posts :'posts',
    comments :'comments',
}
