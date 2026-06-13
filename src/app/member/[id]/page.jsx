import { getUsersDetails } from "@/lib/data";
import { Avatar, Card, CardHeader, Chip } from "@heroui/react";

const MemberDetails = async ({ params }) => {
  const { id } = await params;
  const user = await getUsersDetails(id);
  console.log(user);

  return (
    <div>
      <Card className="max-w-md mx-auto shadow-sm border-2 border-gray-100 p-8">
        <CardHeader className="flex gap-4 items-center">
          <img
            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random&size=64`}
            alt={user.name}
            className="w-20 h-20 rounded-full object-cover border border-gray-100"
          />
          <div>
            <h2 className="text-xl font-bold">{user.name}</h2>
            <p className="text-small text-default-500">{user.occupation}</p>

            <Chip
              size="sm"
              color={user.role === "admin" ? "danger" : "primary"}
              variant="flat"
              className=""
            >
              {user.role}
            </Chip>
          </div>
        </CardHeader>

        <div className="space-y-3">
          <div>
            <span className="font-semibold">Email:</span>
            <p>{user.email}</p>
          </div>

          <div>
            <span className="font-semibold">Phone:</span>
            <p>{user.phone}</p>
          </div>

          <div>
            <span className="font-semibold">Address:</span>
            <p>{user.address}</p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default MemberDetails;
