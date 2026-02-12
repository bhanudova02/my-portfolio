import { useEffect, useMemo, useState } from "react"
import { FaListCheck, FaUserShield } from "react-icons/fa6"
import { LuShieldCheck } from "react-icons/lu"
import { createAdmin, deleteAdmin, fetchAdmins, updateAdmin } from "../../lib/api"
import { hashAdminPassword } from "../../lib/adminAuth"

const adminAccessPages = [
  "Upload Items",
  "View Items",
  "Latest Orders",
  "Order History",
  "Riders",
  "Notifications",
  "Create Admin",
]

export default function CreateAdminPage() {
  const [admins, setAdmins] = useState([])
  const [selectedAdminId, setSelectedAdminId] = useState("")
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [permissions, setPermissions] = useState([])
  const [status, setStatus] = useState({ type: "", message: "" })
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    let isMounted = true

    const loadAdmins = async () => {
      try {
        const data = await fetchAdmins()
        if (isMounted) setAdmins(data)
      } catch (error) {
        if (isMounted) setStatus({ type: "error", message: error.message || "Failed to load admins." })
      }
    }

    loadAdmins()
    return () => {
      isMounted = false
    }
  }, [])

  useEffect(() => {
    if (!selectedAdminId) {
      setPermissions([])
      return
    }
    const selectedAdmin = admins.find((admin) => String(admin.id) === String(selectedAdminId))
    setPermissions(selectedAdmin?.permissions || [])
  }, [selectedAdminId, admins])

  const selectedAdmin = useMemo(
    () => admins.find((admin) => String(admin.id) === String(selectedAdminId)) || null,
    [admins, selectedAdminId],
  )

  const handlePermissionToggle = (permission) => {
    setPermissions((prev) =>
      prev.includes(permission) ? prev.filter((value) => value !== permission) : [...prev, permission],
    )
  }

  const handleCreateAdmin = async () => {
    setStatus({ type: "", message: "" })
    if (username.trim().length < 4) {
      setStatus({ type: "error", message: "Username must be at least 4 characters." })
      return
    }
    if (password.length < 4) {
      setStatus({ type: "error", message: "Password must be at least 4 characters." })
      return
    }

    setIsSaving(true)
    try {
      const passwordHash = await hashAdminPassword(password)
      const newAdmin = await createAdmin({
        username: username.trim(),
        password_hash: passwordHash,
        permissions: [],
      })
      setAdmins((prev) => [...prev, newAdmin])
      setUsername("")
      setPassword("")
      setStatus({ type: "success", message: "Admin created successfully." })
    } catch (error) {
      setStatus({ type: "error", message: error.message || "Failed to create admin." })
    } finally {
      setIsSaving(false)
    }
  }

  const handleUpdatePermissions = async () => {
    if (!selectedAdmin) {
      setStatus({ type: "error", message: "Select an admin first." })
      return
    }

    setIsSaving(true)
    setStatus({ type: "", message: "" })
    try {
      const updated = await updateAdmin(selectedAdmin.id, { permissions })
      setAdmins((prev) => prev.map((admin) => (admin.id === updated.id ? updated : admin)))
      setStatus({ type: "success", message: "Permissions updated successfully." })
    } catch (error) {
      setStatus({ type: "error", message: error.message || "Failed to update permissions." })
    } finally {
      setIsSaving(false)
    }
  }

  const handleDeleteAdmin = async (id) => {
    const ok = window.confirm("Delete this admin?")
    if (!ok) return

    setIsSaving(true)
    setStatus({ type: "", message: "" })
    try {
      await deleteAdmin(id)
      setAdmins((prev) => prev.filter((admin) => admin.id !== id))
      if (String(selectedAdminId) === String(id)) setSelectedAdminId("")
      setStatus({ type: "success", message: "Admin deleted successfully." })
    } catch (error) {
      setStatus({ type: "error", message: error.message || "Failed to delete admin." })
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="pb-4">
      <div className="flex items-center gap-1 ms-1">
        <FaUserShield className="text-lg md:text-xl text-zinc-700 -mt-0.5" />
        <h2 className="text-[17px] font-semibold text-zinc-700">Admin Permissions</h2>
      </div>

      {status.message ? (
        <p className={`mt-2 ms-1 text-sm ${status.type === "error" ? "text-red-600" : "text-teal-700"}`}>
          {status.message}
        </p>
      ) : null}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-3">
        <div className="space-y-3">
          <div className="bg-white border border-gray-100 px-6 md:px-10 pt-6 md:pt-8 pb-7 md:pb-10 rounded-md w-full">
            <div className="space-y-2">
              <div>
                <label className="text-sm font-semibold text-zinc-700">User Name</label>
                <input
                  type="text"
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  className="w-full mt-1 rounded-md border border-gray-300 px-3 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-zinc-700">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="w-full mt-1 rounded-md border border-gray-300 px-3 py-2.5 text-sm"
                />
              </div>
              <button
                type="button"
                disabled={isSaving}
                onClick={handleCreateAdmin}
                className="mt-1 w-full rounded-md bg-zinc-800 hover:bg-zinc-700 disabled:opacity-70 text-white px-4 py-2.5 text-sm font-semibold"
              >
                Create Admin
              </button>
            </div>
          </div>

          <div className="bg-white border border-gray-100 px-6 md:px-10 pt-6 md:pt-10 pb-4 md:pb-6 rounded-md w-full">
            <h2 className="text-[16px] font-semibold text-zinc-700 flex items-center gap-1">
              <LuShieldCheck className="text-sm md:text-lg text-zinc-700 -mt-1" />
              Allow admin access to selected pages
            </h2>

            <div className="mt-3">
              <label className="text-sm font-semibold text-zinc-700">Select Admin</label>
              <select
                value={selectedAdminId}
                onChange={(event) => setSelectedAdminId(event.target.value)}
                className="w-full mt-1 rounded-md border border-gray-300 px-3 py-2.5 text-sm"
              >
                <option value="">Choose admin</option>
                {admins.map((admin) => (
                  <option key={admin.id} value={admin.id}>
                    {admin.username}
                  </option>
                ))}
              </select>

              <div className="grid grid-cols-2 gap-x-8">
                {adminAccessPages.map((pageTitle) => (
                  <label key={pageTitle} className="flex items-center gap-2 mt-3 select-none border border-gray-100 bg-gray-50/80 px-2 py-1 cursor-pointer rounded-sm hover:bg-gray-200/80">
                    <input
                      type="checkbox"
                      className="w-3.5 h-3.5 accent-gray-600 cursor-pointer"
                      checked={permissions.includes(pageTitle)}
                      onChange={() => handlePermissionToggle(pageTitle)}
                      disabled={!selectedAdminId}
                    />
                    <span className="text-[12px] md:text-[13.5px] mt-[1.5px] font-medium text-zinc-700">{pageTitle}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="w-full flex justify-end mt-4">
              <button
                type="button"
                disabled={isSaving || !selectedAdminId}
                onClick={handleUpdatePermissions}
                className="rounded-md bg-zinc-800 hover:bg-zinc-700 disabled:opacity-70 text-white px-4 py-2 text-sm font-semibold"
              >
                Update Permissions
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-100 px-6 md:px-10 pt-6 md:pt-8 pb-7 md:pb-10 rounded-md w-full max-h-[500px] overflow-auto">
          <h2 className="text-[16px] font-semibold text-zinc-700 flex items-center gap-2">
            <FaListCheck className="text-sm md:text-base text-zinc-700 -mt-1" />
            List Of Admins
          </h2>

          {admins.length === 0 ? (
            <p className="text-center text-gray-500 py-4">No admins created yet.</p>
          ) : (
            <div>
              {admins.map((admin) => (
                <div key={admin.id} className="text-[13px] md:text-[14px] text-zinc-700 font-medium border-b border-gray-100 py-2.5">
                  <div className="flex justify-between items-center gap-2">
                    <div>
                      <h2>{admin.username}</h2>
                      <p className="text-[11px] text-zinc-500">Permissions: {(admin.permissions || []).join(", ") || "None"}</p>
                    </div>
                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={() => handleDeleteAdmin(admin.id)}
                      className="rounded-md bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 text-xs font-semibold disabled:opacity-70"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
