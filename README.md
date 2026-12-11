# MongoDB Checkpoint

This is my MongoDB checkpoint. The goal is to practice the CRUD operations (create, read, update, delete) in the mongo shell, on a `contact` database with a `contactlist` collection.

## Files

- `contact.js`: all the commands of the checkpoint, in order
- `screenshots/`: a screenshot of each step, taken in mongosh

To run everything at once:

```bash
mongosh < contact.js
```

The script starts by dropping `contactlist`, so it can be run again and always gives the same result.

## My choices

- The fields are named `last_name`, `first_name`, `email` and `age`, without spaces, so they are easy to use in the queries
- The collection has a **schema validator**: `last_name`, `first_name` and `age` are required, the email must look like an email, and the age must be a number between 0 and 130
- `email` has a **unique index**. It's partial (`$exists: true`), because Alex and Denzel don't have an email and MongoDB would otherwise see 2 missing emails as a duplicate
- For the id step, I take the real `_id` of Ben with `findOne()` and then search with it, instead of copying an id by hand, so the script works on any machine

## Steps

### 1. Create the database and the collection

`use contact` switches to the database. MongoDB only really creates it when the first collection is created.

![Create the database and the collection](screenshots/01-create-database-and-collection.png)

### 2. Insert the contacts

The 5 contacts are inserted with `insertMany()`.

![Insert the contacts](screenshots/02-insert-contacts.png)

### 3. Display all the contacts

```js
db.contactlist.find()
```

![Display all the contacts](screenshots/03-display-all.png)

### 4. Display one person with their id

```js
db.contactlist.findOne({ _id: ObjectId('...') })
```

![Display one person with their id](screenshots/04-display-one-by-id.png)

### 5. Contacts older than 18

```js
db.contactlist.find({ age: { $gt: 18 } })
```

Result: Ben Moris (26) and Emilie brouge (40).

![Contacts older than 18](screenshots/05-age-over-18.png)

### 6. Contacts older than 18 with "ah" in their name

```js
db.contactlist.find({
  age: { $gt: 18 },
  $or: [{ last_name: /ah/i }, { first_name: /ah/i }]
})
```

I search "ah" in the last name and in the first name, without caring about upper or lower case. The result is empty: none of the 5 names contains "ah". I added `.toArray()` so the shell shows `[]` instead of nothing.

![Contacts older than 18 with "ah"](screenshots/06-age-over-18-and-ah.png)

### 7. Change "Kefi Seif" to "Kefi Anis"

```js
db.contactlist.updateOne(
  { last_name: 'Kefi', first_name: 'Seif' },
  { $set: { first_name: 'Anis' } }
)
```

`$set` only changes the first name, the other fields stay the same. `matchedCount: 1` and `modifiedCount: 1` confirm that one contact was changed.

![Update Kefi Seif to Kefi Anis](screenshots/07-update-kefi-anis.png)

### 8. Delete the contacts under 5

```js
db.contactlist.deleteMany({ age: { $lt: 5 } })
```

`deletedCount: 2`: Alex (4) and Denzel (3) are deleted.

![Delete the contacts under 5](screenshots/08-delete-under-5.png)

### 9. Display all the contacts again

3 contacts are left: Ben Moris, Kefi Anis and Emilie brouge.

![Display all the contacts at the end](screenshots/09-display-all-final.png)

### Bonus: the validation works

- A contact with a negative age is refused: `Document failed validation`
- A second contact with `ben@gmail.com` is refused by the unique index: `E11000 duplicate key error`

![The validation refuses bad contacts](screenshots/10-bonus-validation.png)
