import UserList from "@/src/components/UserList";

export default function UsersPage() {
  return (
    <div className="py-6">
      <h1 className="text-2xl font-bold mb-4">All Users</h1>
      <UserList />
    </div>
  );
}
