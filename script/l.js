        AFRAME.registerComponent('ring-uv', {
            init: function () {
                var el = this.el;
                var apply = function () {
                    var mesh = el.getObject3D('mesh');
                    if (!mesh) return;
                    var g = mesh.geometry, p = g.attributes.position, uv = g.attributes.uv;
                    var a = g.parameters.innerRadius, b = g.parameters.outerRadius;
                    for (var i = 0; i < p.count; i++) {
                        var r = Math.hypot(p.getX(i), p.getY(i));
                        uv.setXY(i, (r - a) / (b - a), 0.5);
                    }
                    uv.needsUpdate = true;
                };
                el.addEventListener('object3dset', apply);
                apply();
            }
        });