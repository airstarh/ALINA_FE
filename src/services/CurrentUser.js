import {guestId}    from "./GuestIdentity.js";
import UtilsData    from "../Utils/UtilsData";
import { reactive } from "vue";

export default class CurrentUser
{
  //##################################################
  /**@type {CurrentUser}*/
  static inst = null;

  static emblemUrl(path)
  {
    const backend = import.meta.env.VITE_APP_ALINA_DEV_BACKEND_ORIGIN;

    if (import.meta.env.DEV && backend && path)
    {
      try
      {
        const url = new URL(path, window.location.origin);

        if (url.origin === new URL(backend).origin && url.pathname.startsWith("/uploads/"))
        {
          return url.pathname + url.search + url.hash;
        }
      }
      catch
      {
        return path;
      }
    }

    return path;
  }

  get emblemUrl()
  {
    return CurrentUser.emblemUrl(this.attributes.emblem);
  }

  constructor()
  {
    this.attributes = {
      id:                  0,
      guestId:             guestId(),
      mail:                null,
      password:            null,
      firstname:           null,
      lastname:            null,
      emblem:              null,
      birth:               null,
      language:            null,
      timezone:            null,
      is_verified:         null,
      banned_till:         null,
      created_at:          null,
      is_deleted:          null,
      last_time:           null,
      last_browser_enc:    null,
      last_ip:             null,
      fingerprint:         null,
      about_myself:        null,
      reset_code:          null,
      reset_required:      null,
      count_notifications: 0,
      rbac_user_role:      [],
    };
  }

  //##################################################
  /**
   * Returns a singleton instance of the current class.
   *
   * @returns {CurrentUser}
   */
  static obj()
  {
    const _static = this;

    if (null === _static.inst)
    {
      _static.inst   = reactive(new _static());
      let attributes = window.localStorage.getItem("CurrentUser");

      if (attributes)
      {
        attributes = JSON.parse(attributes);
        _static.inst.applyAttributes(attributes);
      }
    }

    return _static.inst;
  }

  //##################################################
  applyAttributes(obj)
  {
    this.attributes = {}; // :-)
    for (let [key, value] of Object.entries(obj))
    {
      this.attributes[key] = value;
    }

    if (!this.attributes.id)
    {
      this.attributes.id      = 0;
      this.attributes.guestId = guestId();
    }
    else
    {
      delete this.attributes.guestId;
    }

    window.localStorage.setItem("CurrentUser", JSON.stringify(this.attributes));
  }

  //##################################################
  isLoggedIn()
  {
    if (this.attributes.hasOwnProperty("id"))
    {
      if (!UtilsData.empty(this.attributes.id))
      {
        return true;
      }
    }

    return false;
  }

  //##################################################
  hasRole(name)
  {
    let res = false;

    if (this.isLoggedIn())
    {
      if (this.attributes.rbac_user_role)
      {
        Object.values(this.attributes.rbac_user_role).forEach((r) =>
        {
          if (r.name === name)
          {
            res = true;
          }
        });
      }
    }

    return res;
  }

  hasPerm(name)
  {
    let res = false;

    if (this.isLoggedIn())
    {
      if (this.attributes.rbac_permission)
      {
        Object.values(this.attributes.rbac_permission).forEach((r) =>
        {
          if (r.name === name)
          {
            res = true;
          }
        });
      }
    }

    return res;
  }

  isAdmin(name)
  {
    let res = false;

    if (this.isLoggedIn())
    {
      if (this.hasRole("admin"))
      {
        res = true;
      }
    }

    return res;
  }

  isModerator(name)
  {
    let res = false;

    if (this.isLoggedIn())
    {
      if (this.hasRole("moderator"))
      {
        res = true;
      }
    }

    return res;
  }

  isPrivileged()
  {
    return this.hasRole("privileged");
  }

  owns(id)
  {
    if (!id)
    {
      return false;
    }

    let res = false;

    if (this.isLoggedIn())
    {
      if (this.attributes.id == id)
      {
        res = true;
      }
    }

    return res;
  }

  ownsOrAdminOrModerator(id)
  {
    return this.owns(id) || this.isAdmin() || this.isModerator();
  }

  ownsOrAdminOrModeratorOrPrivileged(id)
  {
    return this.ownsOrAdminOrModerator(id) || this.isPrivileged();
  }

  name()
  {
    const a         = this.attributes;
    const firstname = a.firstname;
    const lastname  = a.lastname;
    const email     = a.mail;
    const id        = a.id;

    if (firstname && lastname)
    {
      return `${firstname} ${lastname}`;
    }

    if (firstname)
    {
      return firstname;
    }

    if (lastname)
    {
      return lastname;
    }

    if (email)
    {
      return email.split("@")[0];
    }

    if (id)
    {
      return `User ID: ${id}`;
    }

    return "Sign-in";
  }
}
