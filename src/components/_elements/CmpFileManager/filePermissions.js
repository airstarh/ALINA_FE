import CurrentUser from "@/services/CurrentUser";

export function canEditFile(file)
{
  const currentUser = CurrentUser.obj();

  return currentUser.owns(file.owner_id)
    || currentUser.isAdmin()
    || currentUser.isModerator();
}
