[COMPONENT_IMPORTS]

const __VIEW_PATH__ = 'admin.pages.users';
const __VIEW_NAMESPACE__ = 'admin.pages.';
const __VIEW_TYPE__ = 'view';
const __VIEW_CONFIG__ = {
    [VIEW_CONFIG_PLACEHOLDER]
};

[COMPONENT_PROPS_INTERFACE]

// View mô tả: không import runtime, không kế thừa class. Runtime (client có ViewDescriptor) dựng
// View/ViewController rồi gọi `setup` với this = View, truyền App lúc chạy. Mọi state phải nằm TRONG setup
// (mỗi instance một bản); chỉ hằng bên dưới được dùng chung giữa các instance.
export default {
    path: __VIEW_PATH__,
    type: __VIEW_TYPE__,
    config: __VIEW_CONFIG__,
    setup(__ctx:[TYPE:any]) {
        const {App, view: $view, data: __data__ = {}, systemData = {}} = __ctx;
        const $app = App;
        const $controller = $view.__ctrl__;
        const __STATE__ = $controller.states;
        const {__base__, __layout__, __page__, __component__, __template__, __module__, __context__, __partial__, __system__, __env = {}, __helper = {}, __site = {}} = systemData;
        const __VIEW_ID__ = __data__.__SSR_VIEW_ID__ || App.View.generateViewId();

        const useState = (value:[TYPE:any]) => {
            return __STATE__.__useState(value);
        };
        const updateRealState = (state:[TYPE:any]) => {
            __STATE__.__.updateRealState(state);
        };

        const lockUpdateRealState = () => {
            __STATE__.__.lockUpdateRealState();
        };
        const updateStateByKey = (key:[TYPE:string], state:[TYPE:any]) => {
            __STATE__.__.updateStateByKey(key, state);
        };


[COMPONENT_DECLARE_VARIABLES_AND_STATES]

[COMPONENT_SCRIPT_CONTENTS]

        $controller.setUserDefinedConfig({
[USER_DEFINED_PROPERTIES_PLACEHOLDER]
        });

        $controller.setup({
[VIEW_SETUP_CONFIG_PLACEHOLDER]
        });

    },
};
