import Ajax        from "./Ajax";
import MessagesObj from "./MessagesObj";
import CurrentUser from "./CurrentUser";
import UtilsObject from "../Utils/UtilsObject";
import ConfigApi   from "../configs/ConfigApi";
import SpinnerObj  from "./SpinnerObj";
import UtilsSys    from "../Utils/UtilsSys";
export default class AjaxAlina extends Ajax
{
  //##################################################
  setOptions(options = {})
  {
    const setup  = ConfigApi.AjaxAlina.options;
    this.options = UtilsObject.mergeRecursively(setup, this.options, options);
    return this;
  }

  //##################################################
  hookBeforeAjaxStarted()
  {
    SpinnerObj.isOn = true;
  }

  //##################################################
  hookResponseNotOk(resp)
  {
    SpinnerObj.isOn = false;

    MessagesObj.set({templateString: "Server error. Status %s", params: [resp.status]}, 3);
  }

  hookNetworkError(e)
  {
    SpinnerObj.isOn = false;
    MessagesObj.set(`Unexpected error.`, 3);
    console.log(">>>>>>>>>>>>>>>>>>>>");
    console.error(e);
    console.log("<<<<<<<<<<<<<<<<<<<<");
  }

  //##################################################
  hookProcessResponse()
  {
    if (this.respType === 'json')
    {
      // ##################################################
      //region Messages
      UtilsSys.processMessages(this.respBody);
      //endregion Messages
      // ##################################################
      const clientRedirect = this.respBody?.meta?.client_redirect;

      if (
        this.classBehaviour.followRedirects
                && typeof clientRedirect?.url === 'string'
                && clientRedirect.url.length > 0
      )
      {
        SpinnerObj.isOn     = false;
        this.options.onDone = () => {};

        if (clientRedirect.replace)
        {
          window.location.replace(clientRedirect.url);
        }
        else
        {
          window.location.assign(clientRedirect.url);
        }

        return;
      }

      // ##################################################
      //region CurrentUser
      if (this.respBody["CurrentUser"])
      {
        const CU = CurrentUser.obj();
        CU.applyAttributes(this.respBody["CurrentUser"]);
        ConfigApi.AjaxAlina.options.headers.uid   = CU.attributes.id;
        ConfigApi.AjaxAlina.options.headers.token = CU.attributes.token;
      }
      //endregion CurrentUser
    }

    //##########
    if (this.respType === 'text')
    {
      MessagesObj.set({text: this.respBody, translate: false}, 3);
      this.options.onDone = () => {};
    }

    //##########
    SpinnerObj.isOn = false;
    //##########
  }
}
