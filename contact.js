// Run with: mongosh < contact.js (each result is printed, like in the shell)
db = db.getSiblingDB('contact');
db.contactlist.drop();

// 1. Create the collection, with a schema so a bad document can't be saved
db.createCollection('contactlist', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['last_name', 'first_name', 'age'],
      properties: {
        last_name: { bsonType: 'string', minLength: 1 },
        first_name: { bsonType: 'string', minLength: 1 },
        email: { bsonType: 'string', pattern: '^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$' },
        age: { bsonType: 'number', minimum: 0, maximum: 130 },
      },
    },
  },
});

db.contactlist.createIndex(
  { email: 1 },
  { unique: true, partialFilterExpression: { email: { $exists: true } } },
);

// 2. Insert the contacts
db.contactlist.insertMany([
  { last_name: 'Ben', first_name: 'Moris', email: 'ben@gmail.com', age: 26 },
  { last_name: 'Kefi', first_name: 'Seif', email: 'kefi@gmail.com', age: 15 },
  { last_name: 'Emilie', first_name: 'brouge', email: 'emilie.b@gmail.com', age: 40 },
  { last_name: 'Alex', first_name: 'brown', age: 4 },
  { last_name: 'Denzel', first_name: 'Washington', age: 3 },
]);

// 3. Display all the contacts
db.contactlist.find();

// 4. Display one person with their id
const benId = db.contactlist.findOne({ last_name: 'Ben' })._id;
db.contactlist.findOne({ _id: benId });

// 5. Contacts older than 18
db.contactlist.find({ age: { $gt: 18 } });

// 6. Contacts older than 18 with "ah" in their name
// (toArray() shows [] when nothing matches, find() alone prints nothing)
db.contactlist.find({
  age: { $gt: 18 },
  $or: [{ last_name: /ah/i }, { first_name: /ah/i }],
}).toArray();

// 7. Change "Kefi Seif" to "Kefi Anis"
db.contactlist.updateOne(
  { last_name: 'Kefi', first_name: 'Seif' },
  { $set: { first_name: 'Anis' } },
);

// 8. Delete the contacts under 5
db.contactlist.deleteMany({ age: { $lt: 5 } });

// 9. Display all the contacts
db.contactlist.find();
